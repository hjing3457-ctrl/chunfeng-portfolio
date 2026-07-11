# 春风十二度个人作品集网站

## 项目简介（一句话）

一个用于展示 AI 探索、作品集、文章和个人成长过程的个人主页。

## 快速开始

安装依赖：

```bash
npm install
```

本地预览：

```bash
npm run dev
```

如果 PowerShell 阻止 `npm.ps1` 执行，可以使用：

```bash
npm.cmd run dev
```

构建生产版本：

```bash
npm run build
```

## 功能列表（与当前代码保持同步）

- 单页滚动式个人作品集首页
- 首页 Hero、最近在做什么、关于我、作品集、文章、联系我模块
- Hero 保留轻 AI 轨道球视觉、音乐播放器卡片和签名卡片
- 顶部导航：首页 / 作品集 / 文章 / 关于我
- 本地 data 文件管理个人信息、项目和文章
- 文章与项目卡片均支持进入独立详情页
- 可选接入 Dify AI 聊天助手
- 明亮柔和渐变视觉风格，包含卡片悬浮和按钮 hover 反馈
- 桌面端、平板和手机端响应式布局，移动端导航采用横向滚动展示

## 配置说明

网站不依赖自建后端，内容由 `src/data/` 下的本地文件驱动。若需启用 Dify 聊天助手，请在 `index.html` 中将两处 `YOUR_DIFY_CHATBOT_TOKEN` 替换为自己的公开嵌入令牌；不要把私密 API Key 提交到仓库。

## 项目结构

```text
src/
  assets/
  components/
  data/
  styles/
  App.jsx
  main.jsx
```

## 测试

当前基础版本以构建验证和浏览器人工预览为主。详见 [docs/TESTING.md](docs/TESTING.md)。

## 变更日志（链接到 CHANGELOG.md）

详见 [CHANGELOG.md](CHANGELOG.md)。
