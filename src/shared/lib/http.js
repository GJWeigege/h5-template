/**
 * 统一的 HTTP 客户端
 * 用于所有 API 请求的统一处理
 * 
 * 特性：
 * - 自动处理 token（支持 CeMeta Auth SDK）
 * - 统一错误处理
 * - 支持加载状态显示
 * - 支持多种请求方式（GET、POST、PUT、DELETE 等）
 */

/**
 * HTTP 请求方法
 * @param {string} url - 请求 URL
 * @param {string} method - HTTP 方法（GET、POST、PUT、DELETE 等）
 * @param {Object} options - 请求选项
 * @param {Object} options.params - URL 参数（GET 请求）
 * @param {Object} options.data - 请求体数据（POST、PUT 等）
 * @param {Object} options.headers - 自定义请求头
 * @param {boolean} options.loading - 是否显示加载状态
 * @returns {Promise<any>} 响应数据
 */
export async function http(url, method = 'GET', options = {}) {
  const { params, data, headers = {}, loading = true } = options;

  // 构建完整 URL（包含查询参数）
  let fullUrl = url;
  if (params && method === 'GET') {
    const queryString = new URLSearchParams(params).toString();
    fullUrl = `${url}${queryString ? `?${queryString}` : ''}`;
  }

  // 构建请求头
  // 如果是 FormData，不设置 Content-Type（让浏览器自动设置）
  const isFormData = data instanceof FormData;
  const requestHeaders = {
    ...(!isFormData && { 'Content-Type': 'application/json' }),
    ...headers,
  };

  // 获取 token（如果存在）
  // CeMeta 项目通常使用 x-token 头，也支持 Authorization
  const token = getAuthToken();
  if (token) {
    // CeMeta 后端通常使用 x-token
    requestHeaders['x-token'] = token;
    // 同时设置 Authorization（兼容其他后端）
    requestHeaders['Authorization'] = `Bearer ${token}`;
  }

  // 显示加载状态
  if (loading) {
    showLoading();
  }

  try {
    const response = await fetch(fullUrl, {
      method,
      headers: requestHeaders,
      body: data ? (isFormData ? data : JSON.stringify(data)) : undefined,
    });

    // 隐藏加载状态
    if (loading) {
      hideLoading();
    }

    // 检查响应状态
    if (!response.ok) {
      const error = await handleHttpError(response);
      throw error;
    }

    // 解析响应数据
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      return await response.json();
    } else {
      return await response.text();
    }
  } catch (error) {
    // 隐藏加载状态
    if (loading) {
      hideLoading();
    }

    // 处理错误
    handleError(error);
    throw error;
  }
}

/**
 * 获取认证 token
 * 优先使用 CeMeta Auth SDK，fallback 到 localStorage
 * @returns {string|null} token
 */
function getAuthToken() {
  // 优先使用 CeMeta Auth SDK（如果已加载）
  if (typeof cemetaAuth !== 'undefined' && typeof cemetaAuth.getToken === 'function') {
    const token = cemetaAuth.getToken();
    if (token) {
      return token;
    }
  }
  
  // Fallback: 从 localStorage 获取 token
  if (typeof localStorage !== 'undefined') {
    // 支持多种 token key（兼容不同项目）
    const tokenKeys = ['cemeta_token', 'cemeta_auth_token', 'token', 'auth_token'];
    for (const key of tokenKeys) {
      const token = localStorage.getItem(key);
      if (token) {
        return token;
      }
    }
  }
  
  return null;
}

/**
 * 处理 HTTP 错误
 * @param {Response} response - Fetch 响应对象
 * @returns {Promise<Error>} 错误对象
 */
async function handleHttpError(response) {
  let errorMessage = `HTTP ${response.status}: ${response.statusText}`;
  
  try {
    const errorData = await response.json();
    if (errorData.message) {
      errorMessage = errorData.message;
    }
  } catch (e) {
    // 响应不是 JSON 格式，使用默认错误消息
  }

  const error = new Error(errorMessage);
  error.status = response.status;
  error.statusText = response.statusText;
  return error;
}

/**
 * 处理错误
 * @param {Error} error - 错误对象
 */
function handleError(error) {
  // 根据错误类型显示错误提示
  // 可以根据项目需求使用 toast、alert 等方式
  console.error('API 请求错误:', error);
  
  // 如果是 401 未授权，可以跳转到登录页
  if (error.status === 401) {
    // 跳转到登录页
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
  }
}

/**
 * 显示加载状态
 */
function showLoading() {
  // 根据项目需求实现加载状态显示
  // 可以使用全局 loading 元素或 toast 提示
  const loadingEl = document.getElementById('global-loading');
  if (loadingEl) {
    loadingEl.style.display = 'block';
  }
}

/**
 * 隐藏加载状态
 */
function hideLoading() {
  const loadingEl = document.getElementById('global-loading');
  if (loadingEl) {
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

