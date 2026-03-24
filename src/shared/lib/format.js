/**
 * 错误与文案格式化（与 CeMeta 后端常见返回对齐，参考 cemetaai-pure-js-v7/js/api.js）
 * @param {string} [msg] - 原始错误信息
 * @returns {string} 面向用户的提示文案
 */
export function formatErrorMessage(msg) {
  if (!msg) return '请求失败，请稍后重试';

  const s = String(msg);

  if (s.includes('context deadline exceeded') || s.includes('Client.Timeout')) {
    return '服务响应超时，请稍后重试。若持续出现，可能是服务繁忙，请稍候再试。';
  }

  if (/network|connection|Failed to fetch/i.test(s)) {
    return '网络异常，请检查网络后重试。';
  }

  if (s.includes('coze send error')) {
    return 'AI 服务暂时不可用，请稍后重试。';
  }

  return s;
}

/**
 * 解析 CeMeta 常见 JSON 响应：{ code, message, data }
 * @param {Object} body - 已解析的 JSON
 * @returns {{ ok: boolean, data: *, message: string }} 统一结构
 */
export function parseCeMetaEnvelope(body) {
  if (!body || typeof body !== 'object') {
    return { ok: false, data: null, message: '响应格式异常' };
  }
  const code = body.code;
  const ok = code === undefined || code === 0 || code === '0';
  return {
    ok,
    data: body.data,
    message: body.message || (ok ? '' : '请求失败'),
  };
}
