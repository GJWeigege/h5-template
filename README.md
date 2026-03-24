# H5 项目开发规范模板（纯 HTML+JS+CSS）

这是一个基于 **OpenSpec** 和 **Spec Kit** 规范的纯 HTML+JS+CSS H5 移动端项目开发模板，用于规范化和标准化移动端前端项目的开发流程。

## 核心特性

- 📋 **规范驱动开发**：所有代码必须基于 OpenSpec 提案和 Spec Kit 规范生成
- 🤖 **AI 辅助开发**：自动识别开发角色，应用相应的提示词模板
- 🔄 **完整工作流**：从需求到代码的完整自动化流程
- 📁 **标准化结构**：统一的目录结构和文件组织规范
- 📱 **移动端优先**：所有开发都考虑移动端适配和用户体验
- 🎯 **完全静态**：使用纯 HTML+JS+CSS，**不需要 Node.js 环境**，可直接在浏览器中运行

## 开发流程

### 三阶段开发流程

1. **产品经理阶段**：将需求转化为 OpenSpec 提案
2. **架构师阶段**：将提案细化为 Spec Kit 规范
3. **开发人员阶段**：根据规范生成代码

### 自动工作流识别

AI 会根据你的输入自动识别角色并应用相应的提示词：

- 描述需求 → 自动进入产品经理模式
- 提到评审/规范 → 自动进入架构师模式
- 要求创建/实现 → 自动进入开发人员模式

详细说明见 `agents/AGENTS.md` 和 `.cursor/workflow-context.mdc`

## 目录结构

```
.
├── agents/                    # AI 角色提示词模板
│   ├── AGENTS.md             # AI 协作入口说明
│   └── prompt-templates/     # 各角色的提示词模板
├── .cursor/                  # Cursor IDE 配置
│   ├── commands.json         # 自定义指令
│   ├── rules.mdc            # 项目级开发规则
│   ├── workflow-context.mdc  # 工作流上下文
│   ├── specs/               # 技术规范文档（可选）
│   └── templates/           # 页面等代码片段模板
├── openspec/                 # OpenSpec 提案目录
│   └── changes/             # 变更提案
├── spec-kit/                # Spec Kit 规范目录
│   ├── domains/             # 业务域规范（含 demo 示例）
│   └── shared/              # 共享架构约定
├── EXAMPLES.md              # 用法示例与与纯 JS 参考项目对照
└── src/                     # 源代码目录
    ├── pages/               # 页面文件（HTML、JS、CSS）；示例见 pages/home/
    ├── domains/             # 业务域代码
    │   ├── {domain}/
    │   │   ├── api/         # API Service（JS 模块）
    │   │   ├── modules/     # 业务模块（JS 模块）
    │   │   └── styles/     # 样式文件（CSS）
    └── shared/              # 共享代码
        ├── lib/             # HTTP、认证、format、dom、utils 等
        ├── ui/              # 轻量 UI（Toast/确认框等，无框架）
        └── styles/          # tokens、reset、feedback 等全局样式
```

### 与 cemetaai-pure-js-v7 能力对照

| 能力 | 模板中的位置 |
|------|----------------|
| `x-token` / Bearer、统一 fetch | `src/shared/lib/http.js` |
| 错误文案友好化 | `src/shared/lib/format.js` |
| DOM 快捷选择 | `src/shared/lib/dom.js` |
| Toast / 确认框 | `src/shared/ui/feedback.js` + `src/shared/styles/feedback.css` |
| 设计变量与 reset | `src/shared/styles/tokens.css`、`reset.css` |
| CeMeta Auth SDK | 页面 HTML 引入 + `src/shared/lib/auth.js` |

复杂单页逻辑（工作流、历史记录、大图压缩等）建议按业务域拆到 `domains/<domain>/`，从 `cemetaai-pure-js-v7/js/api.js`、`app.js` 按需迁移。

## 快速开始

### 1. 使用项目

**本项目是完全静态的 HTML+JS+CSS 项目，不需要任何 Node.js 环境或构建工具。**

```bash
# 复制模板到新项目
cp -r cemeta-h5-template your-project-name
cd your-project-name

# 直接在浏览器中打开 HTML 文件即可（使用 ES Module 时请用本地服务器）
# 例如：打开 src/pages/home/index.html
```

### 2. 开发方式

#### 方式一：直接打开 HTML 文件（推荐）
- 直接在浏览器中打开 `src/pages/{route}/index.html`
- 使用浏览器的开发者工具进行调试
- 修改代码后刷新浏览器即可看到效果

#### 方式二：使用本地服务器（推荐用于开发）
如果需要使用 ES6 模块（import/export），建议使用本地服务器：

```bash
# 使用 Python 内置服务器（Python 3）
python -m http.server 8000

# 或使用 Python 2
python -m SimpleHTTPServer 8000

# 或使用 PHP 内置服务器
php -S localhost:8000

# 然后在浏览器中访问 http://localhost:8000/src/pages/home/index.html
```

### 3. 样式开发

#### 使用纯 CSS
- 直接编写 CSS 文件，在 HTML 中使用 `<link>` 标签引入
- 支持所有现代 CSS 特性（CSS Variables、Grid、Flexbox 等）

#### 使用 CSS 预处理器（可选）
如果需要使用 LESS/SCSS，可以使用以下方式：

1. **在线编译工具**：
   - [Less.js](https://lesscss.org/) - 在浏览器中直接使用 LESS
   - [Sass.js](https://sass.js.org/) - 在浏览器中直接使用 SCSS

2. **浏览器扩展**：
   - 使用浏览器扩展自动编译 LESS/SCSS

3. **本地工具**（可选，需要 Node.js）：
   - 如果团队需要，可以单独安装 LESS/SCSS 编译器
   - 但这**不是必需的**，项目本身不需要 Node.js

### 4. 代码检查（可选）

如果需要代码检查，可以使用：

1. **浏览器开发者工具**：
   - 直接在浏览器控制台查看错误

2. **在线工具**：
   - [ESLint Playground](https://eslint.org/play/) - 在线 ESLint 检查

3. **编辑器插件**：
   - VS Code ESLint 插件
   - Cursor 内置代码检查

## 使用指南

### CeMeta Auth SDK 集成

如果项目需要登录功能，必须使用 CeMeta Auth SDK（**SDK 自带登录弹窗，无需创建登录页面**）：

1. **在 HTML 中引入 SDK**：
   ```html
   <script src="https://resource-cdn.cemeta.cn/static/sdk/cemeta-auth-sdk-v1.js"></script>
   <script>
       // SDK 加载检查
       window.addEventListener('load', () => {
           if (typeof cemetaAuth !== 'undefined' && typeof cemetaAuth.showLoginModal === 'function') {
               console.log('CeMeta Auth SDK 加载成功');
           } else {
               console.error('CeMeta Auth SDK 加载失败');
           }
       });
   </script>
   ```

2. **使用 SDK 进行登录**：
   ```javascript
   // 检查登录状态
   if (typeof cemetaAuth !== 'undefined' && cemetaAuth.isLoggedIn()) {
       // 已登录逻辑
   } else {
       // 未登录：显示登录弹窗（SDK 自带）
       if (typeof cemetaAuth !== 'undefined' && typeof cemetaAuth.showLoginModal === 'function') {
           // 开始监听登录状态
           startLoginCheck();
           // 打开 SDK 登录弹窗
           cemetaAuth.showLoginModal();
       }
   }

   // 监听登录状态变化
   function startLoginCheck() {
       const interval = setInterval(() => {
           if (typeof cemetaAuth !== 'undefined' && cemetaAuth.isLoggedIn()) {
               clearInterval(interval);
               // 登录成功后的处理
               handleLoginSuccess();
           }
       }, 500);
   }
   ```

3. **HTTP 客户端自动处理 token**：
   - HTTP 客户端会自动从 SDK 获取 token
   - 无需手动管理 token
   - 所有 API 请求会自动携带 token

**参考模板**：
- SDK 工具模块：`src/shared/lib/auth.js`
- API Service 模板：`src/shared/lib/api.js`

### 文件组织

- **HTML 文件**：`src/pages/{route}/index.html`
- **JS 文件**：`src/pages/{route}/index.js`（使用 ES6 模块）
- **CSS 文件**：`src/pages/{route}/index.css`

### ES6 模块使用

```html
<!-- index.html -->
<script type="module" src="./index.js"></script>
```

```javascript
// index.js
import { http } from '../../shared/lib/http.js';
import { loadUserList } from '../../domains/user/modules/userList.js';
```

### 移动端适配

- 使用 `rem` 作为主要单位（基于根字体大小）
- 使用 `vw`、`vh` 进行视口适配
- 在 HTML 中添加 viewport meta 标签：
  ```html
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  ```

## 移动端开发规范

### CSS 样式规范

1. **移动端适配**：
   - 使用 `rem` 作为主要单位（基于根字体大小，通常 1rem = 100px）
   - 使用 `vw`、`vh` 进行视口适配
   - 避免使用固定 `px`（除非必要，如边框、阴影等）

2. **触摸交互**：
   - 按钮、链接等交互元素至少 44x44px（移动端最小触摸区域）
   - 列表项之间保持足够的间距（至少 8px）
   - 避免使用 hover 状态（移动端不支持）

3. **命名规范**：
   - 使用 BEM 命名规范：`.block__element--modifier`
   - 类名必须语义化

### JavaScript 开发规范

1. **模块化**：
   - 使用 ES6 模块（import/export）组织代码
   - 每个功能模块独立文件
   - API Service 与业务逻辑分离

2. **API 调用规范**：
   - 页面 JS **禁止**直接调用 HTTP 客户端
   - 页面 JS **必须**通过 JS 模块调用 API Service
   - JS 模块调用 API Service
   - API Service 调用 HTTP 客户端

3. **代码组织**：
   - 使用原生 JavaScript，不使用框架
   - 使用 JSDoc 注释说明函数和参数
   - 遵循 ES6+ 语法规范

## 注意事项

1. **完全静态**：本项目是纯 HTML+JS+CSS，**不需要 Node.js 环境**
2. **ES6 模块**：使用 ES6 模块时，需要通过 HTTP 服务器访问（不能直接打开 file://）
3. **规范优先**：没有规范文件时，必须自动执行完整流程，不要直接生成代码
4. **自动检查**：在生成代码前，必须先检查规范文件是否存在
5. **模板使用**：必须使用 `.cursor/templates/` 中的模板
6. **原生开发**：使用纯 HTML+JS+CSS，不使用任何框架（React、Vue 等）
7. **移动端适配**：所有页面必须考虑移动端适配，使用 rem/vw/vh 单位
8. **触摸交互**：确保所有交互元素足够大，符合移动端触摸规范

## 更多信息

- 详细使用示例与纯 JS 项目对照：查看 `EXAMPLES.md`
- AI 协作说明：查看 `agents/AGENTS.md`
- 工作流说明：查看 `.cursor/workflow-context.mdc`
- H5 开发规范：查看 `.cursor/rules.mdc`

## 许可证

根据项目需要添加许可证信息。
