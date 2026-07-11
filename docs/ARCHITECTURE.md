# 架构说明

## 当前架构

当前版本是无后端、无数据库的 React + Vite 静态前端网站。

```text
main.jsx
  App.jsx
    components/*
      data/*
    styles/global.css
```

## 模块职责

- `src/components/`：页面展示组件，每个组件负责一个页面模块或文章详情展示。
- `src/data/`：集中管理个人资料、项目、文章和能力卡片等内容。
- `src/styles/global.css`：全局视觉风格、响应式布局和轻量交互。

## 文章详情路由

当前未引入 `react-router-dom`。文章详情页通过浏览器 History API 在 `App.jsx` 中实现轻量前端路由：

- `/articles/ai-product-practice`
- `/articles/rag-common-problems`
- `/articles/prompt-structured-thinking`

## 后续扩展方向

- 文章内容可从本地 Markdown 读取。
- 项目图片可替换为 `src/assets/` 中的本地图片。
- 如果未来接入 CMS，应新增 adapter 层隔离外部服务变化。
