/**
 * API Service 模板
 * 展示如何使用 HTTP 客户端调用后端接口
 * 
 * 使用方式：
 * 1. 复制此文件到对应的业务域目录（如 src/domains/user/api/userService.js）
 * 2. 根据实际业务需求修改 API 路径和参数
 * 3. 在页面 JS 模块中导入并使用
 */

import { httpClient } from '../lib/http.js';

// API 基础配置（根据实际项目修改）
const API_CONFIG = {
  BASE_URL: 'https://example.cemeta.cn',
  AUTH_URL: 'https://resource-api.cemeta.cn',
};

/**
 * 用户相关 API Service
 */
export const userService = {
  /**
   * 获取用户信息
   * @returns {Promise<Object>} 用户信息
   */
  async getUserInfo() {
    const response = await httpClient.get(`${API_CONFIG.AUTH_URL}/api/user/info`, {
      loading: true,
    });

    if (response.code !== 0) {
      throw new Error(response.message || '获取用户信息失败');
    }

    return response.data;
  },

  /**
   * 更新用户信息
   * @param {Object} userInfo - 用户信息
   * @returns {Promise<Object>} 更新结果
   */
  async updateUserInfo(userInfo) {
    const response = await httpClient.post(`${API_CONFIG.AUTH_URL}/api/user/update`, {
      data: userInfo,
      loading: true,
    });

    if (response.code !== 0) {
      throw new Error(response.message || '更新用户信息失败');
    }

    return response.data;
  },
};

/**
 * 通用 API Service 示例
 */
export const commonService = {
  /**
   * 获取列表数据
   * @param {string} endpoint - API 端点
   * @param {Object} params - 请求参数
   * @returns {Promise<Object>} 列表数据
   */
  async getList(endpoint, params = {}) {
    const response = await httpClient.get(`${API_CONFIG.BASE_URL}${endpoint}`, {
      params,
      loading: true,
    });

    if (response.code !== 0) {
      throw new Error(response.message || '获取列表失败');
    }

    return response.data;
  },

  /**
   * 上传文件
   * @param {File} file - 文件对象
   * @param {string} endpoint - 上传端点
   * @returns {Promise<string>} 上传后的 URL
   */
  async uploadFile(file, endpoint = '/api/upload') {
    // 前端校验文件大小（可选）
    const MAX_SIZE = 5 * 1024 * 1024; // 5MB
    if (file.size > MAX_SIZE) {
      throw new Error('文件大小不能超过 5MB');
    }

    const formData = new FormData();
    formData.append('file', file);

    const response = await httpClient.post(`${API_CONFIG.BASE_URL}${endpoint}`, {
      data: formData, // FormData 会自动处理
      loading: true,
    });

    if (response.code !== 0) {
      throw new Error(response.message || '文件上传失败');
    }

    return response.data?.url || response.data;
  },
};

// 导出所有 Service
export default {
  user: userService,
  common: commonService,
};
