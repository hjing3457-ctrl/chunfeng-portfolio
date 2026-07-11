# 内容数据契约

当前 V1.1 没有自建后端 API。页面内容通过 `src/data/` 下的本地数据文件驱动，并通过 Dify 托管脚本加载 AI 聊天助手。

## Dify 聊天助手

- 加载脚本：`https://udify.app/embed.min.js`
- 配置入口：`index.html` 中的 `window.difyChatbotConfig`
- `inputs`、`systemVariables` 和 `userVariables` 当前均使用空对象
- 助手按钮固定显示在页面右下角，窗口尺寸为 `24rem × 40rem`

## profile.js

- `profile.name`：公开品牌名，当前统一为「春风十二度」。
- `profile.roles`：Hero 和关于我模块展示的身份标签。
- `profile.heroTitleLines` / `profile.heroDescription`：Hero 主标题和副文案。
- `profile.about`：关于我介绍文案。
- `profile.contacts`：Email、微信和其他平台占位；当前不展示 GitHub。
- `profile.metrics`：关于我模块中的项目数据。
- `profile.heroTags`：Hero 右侧轨道球标签。
- `profile.musicCard`：Hero 音乐播放器卡片文案。
- `profile.signature`：Hero 签名卡片文案。
- `navigationItems`：顶部导航锚点，顺序固定为：首页 / 作品集 / 文章 / 关于我。
- `statusItems`：现在的我模块卡片。
- `strengths`：我的优势模块卡片。

## projects.js

每个项目包含：

- `title`：项目名称
- `description`：项目简介
- `tags`：项目标签
- `gradient`：当前占位图渐变背景

## articles.js

每篇文章包含：

- `slug`：文章详情页路径标识，例如 `/articles/ai-product-practice`
- `title`：文章标题
- `summary`：文章摘要
- `category`：文章分类
- `date`：发布日期
- `readTime`：阅读时长
- `content`：正文块数组，支持 `paragraph`、`heading`、`quote`、`highlight`

后续如果升级为 Markdown 或 CMS，应保持组件层读取到的数据结构稳定，优先新增 adapter 做转换。
