/**
 * Demo 业务模块：组合 API 与 UI 反馈（页面只负责事件绑定时可再拆）
 */
import { fetchUserInfo } from '../api/demoService.js';
import { showToast } from '../../../shared/ui/feedback.js';
import { checkLoginStatus, showLoginModal } from '../../../shared/lib/auth.js';

/**
 * 初始化首页交互
 */
export function initDemoHome() {
  const btnUser = document.querySelector('[data-action="load-user"]');
  const btnLogin = document.querySelector('[data-action="login"]');
  const statusEl = document.querySelector('[data-bind="login-status"]');

  function renderStatus() {
    if (!statusEl) return;
    statusEl.textContent = checkLoginStatus() ? '已登录' : '未登录';
  }

  renderStatus();

  if (btnLogin) {
    btnLogin.addEventListener('click', () => {
      showLoginModal();
      renderStatus();
    });
  }

  if (btnUser) {
    btnUser.addEventListener('click', async () => {
      if (!checkLoginStatus()) {
        showToast('请先登录', 'warning');
        showLoginModal();
        return;
      }
      try {
        const data = await fetchUserInfo();
        showToast(`你好，${data?.nickname || data?.name || '用户'}`, 'success');
      } catch (e) {
        const msg = e && e.message ? e.message : '请求失败';
        showToast(msg, 'error');
      } finally {
        renderStatus();
      }
    });
  }
}
