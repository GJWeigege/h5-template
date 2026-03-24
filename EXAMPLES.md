# 使用示例

## 本地预览（ES Module 需要 HTTP）

在项目根目录执行：

```bash
cd cemeta-h5-template
python -m http.server 8080
```

浏览器打开：`http://localhost:8080/src/pages/home/index.html`

> 若直接 `file://` 打开，`import` 会被浏览器拦截。

## HTTP 客户端

```javascript
import { httpClient } from '../../shared/lib/http.js';

// 可选：retries / signal / onUnauthorized
const data = await httpClient.get('https://api.example.com/ping', {
  loading: true,
  retries: 2,
  signal: controller.signal,
  onUnauthorized: () => { /* 自定义 401，不弹 SDK */ },
});
```

401 时默认尝试 `cemetaAuth.showLoginModal()`（需先引入 CeMeta Auth SDK）。

## 认证与登录弹窗

```javascript
import { checkLoginStatus, showLoginModal } from '../../shared/lib/auth.js';

if (!checkLoginStatus()) {
  showLoginModal();
}
```

## Toast / 确认框

```javascript
import { showToast, showConfirm } from '../../shared/ui/feedback.js';

showToast('保存成功', 'success');
showConfirm('确定删除？', () => { /* 确定 */ }, () => { /* 取消 */ });
```

需在页面中引入 `src/shared/styles/feedback.css`。

## 与 cemetaai-pure-js-v7 的对应关系

| 纯 JS 单页中的能力 | 本模板中的位置 |
|-------------------|----------------|
| `API.getToken` / fetch 带 `x-token` | `shared/lib/http.js` |
| 错误文案友好化 | `shared/lib/format.js` → `formatErrorMessage` |
| `$` / `$$` / `getTemplate` | `shared/lib/dom.js` |
| Toast / Confirm（DOM） | `shared/ui/feedback.js` + `shared/styles/feedback.css` |
| 设计变量、reset | `shared/styles/tokens.css`、`reset.css` |

业务项目可将 **workflow / 工作流** 等接口按域拆到 `src/domains/<domain>/api/`，保持与 `cemetaai-pure-js-v7/js/api.js` 相同的契约时再逐条迁移。
