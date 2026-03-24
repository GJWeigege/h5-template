/**
 * Demo 业务域 — API Service 示例
 * 页面与模块仅调用此处，不直接使用 http（见 .cursorrules 调用链）
 */
import { httpClient } from '../../../shared/lib/http.js';

/** 按项目修改 BASE / AUTH 域名 */
const API_CONFIG = {
  AUTH_URL: 'https://resource-api.cemeta.cn',
};

/**
 * 获取用户信息（需登录；401 时由 http 客户端触发 SDK 或 onUnauthorized）
 * @returns {Promise<Object>}
 */
export async function fetchUserInfo() {
  const response = await httpClient.get(`${API_CONFIG.AUTH_URL}/api/user/info`, {
    loading: true,
  });

  if (response.code !== 0) {
    throw new Error(response.message || '获取用户信息失败');
  }

  return response.data;
}
