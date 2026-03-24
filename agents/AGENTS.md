# AI 协作说明（H5 模板）

本仓库与 **OpenSpec / Spec Kit**、**`.cursorrules`**、**`.cursor/workflow-context.mdc`** 配合使用。

## 角色与提示词

| 阶段 | 提示词文件 |
|------|------------|
| 产品 / 需求 | `agents/prompt-templates/product-manager.md` |
| 架构 / 规范 | `agents/prompt-templates/architect.md` |
| 前端实现 | `agents/prompt-templates/frontend-developer.md` |

## 调用链（必须遵守）

```
页面 JS → 业务模块 (domains/.../modules) → API Service (domains/.../api) → http.js
```

页面 **禁止** 直接 `import` `http.js` 发请求（见 `.cursorrules`）。

## 参考实现

- 示例页面：`src/pages/home/`
- Demo 业务域：`src/domains/demo/`
- 共享能力：`src/shared/lib/`、`src/shared/ui/`、`src/shared/styles/`
