/**
 * 示例首页入口：仅做模块装配与可选全局错误处理
 */
import { initDemoHome } from '../../domains/demo/modules/demoHome.js';

window.addEventListener('DOMContentLoaded', () => {
  initDemoHome();
});

window.addEventListener('error', (ev) => {
  console.error('[H5 Template] 未捕获错误', ev.error || ev.message);
});

window.addEventListener('unhandledrejection', (ev) => {
  console.error('[H5 Template] 未处理的 Promise 拒绝', ev.reason);
});
