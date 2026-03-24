/**
 * 统一的 HTTP 客户端
 * 用于所有 API 请求的统一处理
 *
 * 特性：
 * - 自动处理 token（支持 CeMeta Auth SDK）
 * - 统一错误处理（可结合 formatErrorMessage）
 * - 支持加载状态、AbortSignal、可选重试
 */

import { formatErrorMessage } from './format.js';

/**
 * @typedef {Object} HttpOptions
 * @property {Object} [params] - URL 查询参数（GET）
 * @property {Object|FormData} [data] - 请求体
 * @property {Object} [headers] - 额外请求头
 * @property {boolean} [loading=true] - 是否显示全局 loading
 * @property {AbortSignal} [signal] - 取消请求
 * @property {number} [retries=0] - 失败重试次数（仅网络类错误）
 * @property {number} [retryDelayMs=400] - 重试间隔基数（指数退避）
 * @property {(err: Error) => void} [onUnauthorized] - 401 时回调（优先于默认行为）
 */

/**
 * HTTP 请求
 * @param {string} url
 * @param {string} [method='GET']
 * @param {HttpOptions} [options={}]
 * @returns {Promise<any>}
 */
export async function http(url, method = 'GET', options = {}) {
  const {
    params,
    data,
    headers = {},
    loading = true,
    signal,
    retries = 0,
    retryDelayMs = 400,
    onUnauthorized,
  } = options;

  let attempt = 0;
  /** @type {Error|null} */
  let lastErr = null;

  while (attempt <= retries) {
    try {
      return await httpOnce(url, method, {
        params,
        data,
        headers,
        loading: loading && attempt === 0,
        signal,
        onUnauthorized,
      });
    } catch (err) {
      lastErr = err instanceof Error ? err : new Error(String(err));
      const retryable = isRetryableError(lastErr) && attempt < retries;
      if (!retryable) {
        handleError(lastErr, onUnauthorized);
        throw lastErr;
      }
      attempt += 1;
      const delay = retryDelayMs * 2 ** (attempt - 1);
      await sleep(delay);
    }
  }

  if (lastErr) {
    handleError(lastErr, onUnauthorized);
    throw lastErr;
  }
  throw new Error('未知错误');
}

/**
 * @param {string} url
 * @param {string} method
 * @param {HttpOptions} options
 */
async function httpOnce(url, method, options) {
  const { params, data, headers = {}, loading = true, signal } = options;

  let fullUrl = url;
  if (params && method === 'GET') {
    const queryString = new URLSearchParams(params).toString();
    fullUrl = `${url}${queryString ? `?${queryString}` : ''}`;
  }

  const isFormData = data instanceof FormData;
  const requestHeaders = {
    ...(!isFormData && { 'Content-Type': 'application/json' }),
    ...headers,
  };

  const token = getAuthToken();
  if (token) {
    requestHeaders['x-token'] = token;
    requestHeaders['Authorization'] = `Bearer ${token}`;
  }

  if (loading) {
    showLoading();
  }

  try {
    const response = await fetch(fullUrl, {
      method,
      headers: requestHeaders,
      body: data ? (isFormData ? data : JSON.stringify(data)) : undefined,
      signal,
    });

    if (loading) {
      hideLoading();
    }

    if (!response.ok) {
      const error = await handleHttpError(response);
      throw error;
    }

    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      return await response.json();
    }
    return await response.text();
  } catch (error) {
    if (loading) {
      hideLoading();
    }
    if (error && typeof error === 'object' && error.name === 'AbortError') {
      throw error;
    }
    throw error instanceof Error ? error : new Error(String(error));
  }
}

/**
 * @param {Error} err
 * @returns {boolean}
 */
function isRetryableError(err) {
  const msg = (err && err.message) || '';
  if (/AbortError|aborted/i.test(msg)) return false;
  return /Failed to fetch|NetworkError|load failed|timeout/i.test(msg);
}

/**
 * @param {number} ms
 * @returns {Promise<void>}
 */
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getAuthToken() {
  if (typeof cemetaAuth !== 'undefined' && typeof cemetaAuth.getToken === 'function') {
    const token = cemetaAuth.getToken();
    if (token) return token;
  }

  if (typeof localStorage !== 'undefined') {
    const tokenKeys = ['cemeta_token', 'cemeta_auth_token', 'token', 'auth_token'];
    for (const key of tokenKeys) {
      const token = localStorage.getItem(key);
      if (token) return token;
    }
  }

  return null;
}

/**
 * @param {Response} response
 * @returns {Promise<Error>}
 */
async function handleHttpError(response) {
  let errorMessage = `HTTP ${response.status}: ${response.statusText}`;

  try {
    const errorData = await response.json();
    if (errorData.message) {
      errorMessage = errorData.message;
    } else if (errorData.msg) {
      errorMessage = errorData.msg;
    }
  } catch (e) {
    // 非 JSON
  }

  const error = new Error(formatErrorMessage(errorMessage));
  error.status = response.status;
  error.statusText = response.statusText;
  return error;
}

/**
 * @param {Error} error
 * @param {(err: Error) => void} [onUnauthorized]
 */
function handleError(error, onUnauthorized) {
  console.error('API 请求错误:', error);

  if (error && error.status === 401) {
    dispatchUnauthorized(error, onUnauthorized);
  }
}

/**
 * 401：优先业务回调；否则尝试 CeMeta SDK 登录弹窗（与模板规范一致）
 * @param {Error} error
 * @param {(err: Error) => void} [onUnauthorized]
 */
function dispatchUnauthorized(error, onUnauthorized) {
  if (typeof onUnauthorized === 'function') {
    onUnauthorized(error);
    return;
  }
  if (typeof cemetaAuth !== 'undefined' && typeof cemetaAuth.showLoginModal === 'function') {
    cemetaAuth.showLoginModal();
    return;
  }
  console.warn('401 未授权：未配置 onUnauthorized，且 CeMeta Auth SDK 不可用');
}

/**
 * 显示加载状态（需在页面放置 id="global-loading" 的元素，见页面模板）
 */
function showLoading() {
  const loadingEl = document.getElementById('global-loading');
  if (loadingEl) {
    loadingEl.hidden = false;
    loadingEl.style.display = 'block';
  }
}

/**
 * 隐藏加载状态
 */
function hideLoading() {
  const loadingEl = document.getElementById('global-loading');
  if (loadingEl) {
    loadingEl.hidden = true;
    loadingEl.style.display = 'none';
  }
}

/**
 * HTTP 客户端便捷方法
 */
export const httpClient = {
  get: (url, options) => http(url, 'GET', options),
  post: (url, options) => http(url, 'POST', options),
  put: (url, options) => http(url, 'PUT', options),
  patch: (url, options) => http(url, 'PATCH', options),
  delete: (url, options) => http(url, 'DELETE', options),
};

export default httpClient;
</think>
正在修复 `http.js`：移除重复的 `dispatchUnauthorized`，并统一 401 处理逻辑。

<｜tool▁calls▁begin｜><｜tool▁call▁begin｜>
Read