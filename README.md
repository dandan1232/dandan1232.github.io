# dandan1232.github.io

Echo Lin 的个人作品集与技术笔记站点。在[作品集首页](https://dandan1232.github.io/)看项目案例和源码，在[技术笔记](https://dandan1232.github.io/notes/)读实现过程。

可以从两篇笔记开始。想了解模型评测，看看[同一道题，三份作品怎么比？](https://dandan1232.github.io/notes/model-eval-lab.html) 想做有记忆的游戏角色，看看[赛博小镇里的角色记忆](https://dandan1232.github.io/notes/cyber-town.html)。

## 本站结构

- 首页与项目案例使用 Vue 3、TypeScript 和 Vite，三维场景与滚动动画使用 Three.js、GSAP 和 Lenis。
- `/notes/`：AI / LLM / RAG / FastGPT / Docker 等技术笔记（独立的 HTML，存放于 `public/notes/`）
- 静态资源：`public/images/`、`public/meta/` 等

## 本地开发

部署工作流使用 Node.js 22。在项目根目录运行 `npm ci` 和 `npm run dev`，按终端显示的地址打开首页。查看笔记时，在同一地址后加 `/notes/`。

| 命令 | 说明 |
| --- | --- |
| `npm ci` | 按锁文件安装依赖 |
| `npm run dev` | 启动开发服务器，使用终端打印的端口 |
| `npm run build` | 类型检查后打包到 `dist/` |
| `npm run preview` | 本地预览构建产物 |
| `npm run typecheck` | 仅类型检查 |

## 部署

推送到 `main` 分支后，由 `.github/workflows/deploy.yml` 自动构建并部署到 GitHub Pages。

仓库 **Settings → Pages → Build and deployment → Source** 需设置为 **GitHub Actions**。

## 更新作品与笔记

| 想改什么 | 从哪里开始 |
| --- | --- |
| 首页项目合集 | 在 [collection.ts](src/content/projects/collection.ts) 填写中英文标题、简介。`thumbnail` 对应[缩略图目录](public/images/project-collection/)里的同名 `.jpg`，填写时省略扩展名。 |
| 详细案例 | 对照 JobTailor 的[中文](src/content/projects/zh/jobtailor.ts)和[英文](src/content/projects/en/jobtailor.ts)版本，保持两份文件同名。展示顺序见 [projectIds](src/content/projects/index.ts)，列表文案与预览见 [previews](src/content/projects/previews/)。 |
| 标签 | 在 [tagVariants.ts](src/components/tagVariants.ts) 查看标签定义。 |
| 技术笔记 | 在 [public/notes/](public/notes/) 添加 HTML 文件，并在[笔记首页](public/notes/index.html)添加入口。 |

首页合集每个项目可以单独填写三个网址。已验证可访问的在线地址填入 `demo`，公开仓库地址填入 `source`，截图地址填入 `preview`。未填体验地址或源码地址时会隐藏对应入口，未填截图地址时可打开站内项目配图。可参考「就这样吧」的配置。

改完后切换中英文，核对标题、配图和跳转地址。运行 `npm run build` 后用 `npm run preview` 检查构建结果。部署时，[GitHub Actions](.github/workflows/deploy.yml) 还会处理笔记页面、生成站点地图并添加单页应用的回退页面。
