/**
 * CeMeta Auth SDK 工具模块
 * SDK 自带登录弹窗，无需创建登录页面
 * 
 * 使用方式：
 * import { checkLoginStatus, showLoginModal } from '../../shared/lib/auth.js';
 */

/**
 * 检查登录状态
 * @returns {boolean} 是否已登录
 */
export function checkLoginStatus() {
  if (typeof cemetaAuth !== 'undefined' && cemetaAuth.isLoggedIn()) {
    return true;
  }
  return false;
}

/**
 * 显示登录弹窗（SDK 自带）
 */
export function showLoginModal() {
  if (typeof cemetaAuth !== 'undefined' && typeof cemetaAuth.showLoginModal === 'function') {
    // 开始监听登录状态
    startLoginCheck();
    
    // 打开 SDK 登录弹窗（SDK内部处理用户类型和登录逻辑）
    cemetaAuth.showLoginModal();
  } else {
    console.error('CeMeta Auth SDK 未加载或加载失败');
    alert('登录服务加载失败，请刷新页面重试');
  }
}

/**
 * 监听登录状态变化
 * 当用户通过 SDK 登录成功后，会自动触发回调
 */
let loginCheckInterval = null;

export function startLoginCheck() {
  // 清除之前的监听
  if (loginCheckInterval) {
    clearInterval(loginCheckInterval);
  }

  // 每 500ms 检查一次登录状态
  loginCheckInterval = setInterval(() => {
    if (typeof cemetaAuth !== 'undefined' && cemetaAuth.isLoggedIn()) {
      // 登录成功，停止监听
      stopLoginCheck();
      
      // 触发登录成功回调（可根据实际需求修改）
      if (typeof window !== 'undefined' && window.handleLoginSuccess) {
        window.handleLoginSuccess();
      }
    }
  }, 500);
}

/**
 * 停止登录状态监听
 */
export function stopLoginCheck() {
  if (loginCheckInterval) {
    clearInterval(loginCheckInterval);
    loginCheckInterval = null;
  }
}

/**
 * 退出登录
 */
export function logout() {
  if (typeof cemetaAuth !== 'undefined' && typeof cemetaAuth.logout === 'function') {
    cemetaAuth.logout();
    // 退出登录后的处理
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  }
}
