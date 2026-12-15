# Ba1rd Personal Website

我的个人网站。

## License

本项目采用根目录 `LICENSE` 中的 Personal Use License。

仅允许个人、非商业地运行未经修改的副本。未经版权所有者事先书面许可，不得复制、修改、分发、再授权、销售，或将本项目用于任何商业产品或服务。

访问地址：

https://ba1rd.github.io

## 本地预览与发布

使用 Node.js 22（与 GitHub Actions 一致），首次运行 `npm ci`，再运行 `npm run dev`。`npm run build` 会先做类型检查，再生成 `dist/`；用 `npm run preview` 查看构建结果。

推送到 `main` 将触发 [GitHub Pages 部署](.github/workflows/deploy.yml)。本地构建会读取文章目录中所有 Markdown，包括未提交的草稿；线上构建只读取 GitHub 上已提交的文件。只改前端时，请按路径暂存文件，提交前用 `git diff --cached --name-only` 核对清单。

## AI 协作开发

Ba1rd 维护本站，OpenAI Codex 参与前端开发、排版调整和浏览器验证。Codex 参与的提交保留原作者，在提交说明末尾添加 `Co-authored-by: Codex <noreply@openai.com>`。协作规则见 [AGENTS.md](AGENTS.md)。

[提交钩子](.githooks/commit-msg) 在检测到 `CODEX_THREAD_ID` 或 `CODEX_SESSION_ID` 时自动补上署名，已有署名不会重复添加。普通终端里的独立人工提交不自动署名。每次新克隆仓库后，在项目根目录执行以下命令启用，仅影响当前仓库：

```sh
git config --local core.hooksPath .githooks
```

可以用 `git log -1 --format=%B` 检查最近的提交；若要恢复默认钩子路径，运行 `git config --local --unset core.hooksPath`。

## 文章文件命名

文章位于 `src/content/articles/`，按发表时间从早到晚使用三位数编号前缀，例如 `001-济南游记.md`。编号仅用于整理文件，不展示在页面上；页面仍按发表时间倒序排列。文章地址优先使用 front matter 中的 `slug`，未设置时使用去掉编号前缀的文件名。

## 1.6 · 英文名、版权署名与文章语言提示

- `02e75ea`：英文首页标题、英文标签页标题和全站版权署名统一使用 `src/data/profile.ts` 中的 `englishName`（Baird）。中文首页仍显示「我是焦海洋。」。
- `9efb456`：英文首页的文章入口改为「Articles (Chinese)」，提示文章以中文撰写。中文导航仍为「我的文章」。

### 回退 1.6

在已同步的 `main` 上确认没有其他暂存或已跟踪文件的改动后，执行以下命令恢复到 `site-v1.5`（`bf4b71c`）。如果只需撤销导航文字和宽度调整，单独运行 `git revert 9efb456` 即可保留姓名修正。

```sh
git fetch origin --tags
git revert --no-commit site-v1.5..site-v1.6
git diff --cached --name-only
npm run build
git commit -m "revert: restore site-v1.5 name, copyright and navigation"
git push origin main
```

## 1.5 · 首页留白、导航与标签页图标

- `db0f0dd`：中英文首页在标题和联系方式之间留白。顶栏移除姓名，左侧为首页和我的文章，右侧为明暗模式和语言切换。文章页保留语言按钮的位置，仅首页可切换语言。
- `0bfeb4d`：标签页改用无文字的书本图标。矢量图标和多尺寸备用图标分别为 `public/favicon.svg`、`public/favicon.ico`。更换时同步更新两份文件和 `index.html` 中的版本参数。

### 回退 1.5

`site-v1.4` 指向更新前的 `3484129`。在 `main` 上确认没有其他暂存或已跟踪文件的改动后，按以下步骤撤销 1.5，保留提交历史：

```sh
git fetch origin --tags
git switch main
git pull --ff-only
git status --short
git revert --no-commit site-v1.4..site-v1.5
git diff --cached --name-only
npm run build
git commit -m "revert: restore the site-v1.4 homepage, navigation and favicon"
git push origin main
```

## 1.4 · 导航、联系入口与协作署名

- 顶栏采用姓名文字，日间和夜间都使用墨蓝、雾灰与琥珀色。夜间模式在左，语言按钮在右。文章页的语言按钮保留原位并停用，文章仍按原文显示。
- 首页提供独立的 163 邮箱和 Gmail 链接，地址维护在 `src/data/profile.ts`。研究兴趣在中文模式显示「Skill 自进化」，在英文模式显示「Skill Self Evolution」。
- `c34e866` 添加 Codex 联合署名规则与提交钩子；`676b402` 调整导航与主题；`5e1cc27` 更新邮箱与研究兴趣。

### 回退 1.4

`site-v1.3` 为更新前的 `28ae736`，`site-v1.4` 为本次发布。以下步骤只撤销本次网站和版本说明改动，保留联合署名规则。先确认 `git status --short` 中没有其他已暂存或已跟踪文件的改动。

```sh
git fetch origin --tags
git switch main
git pull --ff-only
git status --short
git revert --no-commit c34e866..site-v1.4
git diff --cached --stat
npm run build
git commit -m "revert: restore site-v1.3 layout and contact links"
git push origin main
```

若需同时撤销署名规则，将上述回退范围替换为 `site-v1.3..site-v1.4`，并按「AI 协作开发」中的说明恢复默认钩子路径。

## 1.3 · 靛蓝主题与双语首页

- 首页 `/`：桌面双栏、窄屏单栏。用右上角 `EN` / `中文` 切换语言。原始资料仍在 `src/data/profile.ts`，翻译映射在 `src/homeLanguage.ts`，新增条目缺少译文时显示原文。
- 文章列表 `/articles` 和详情 `/articles/:slug`：保留中文、原有排版与链接。首页页脚的文章标题也使用原文。返回首页时恢复上次选择的语言。
- 右上角月亮 / 太阳按钮控制全站夜间模式。默认中文、浅色。浏览器分别以 `home-language` 和 `theme` 保存偏好。配色集中在 `src/style.css` 的 `:root` 和 `:root[data-theme="dark"]`，首页布局在 `src/views/HomeView.vue`。
- 支持键盘跳至正文、浏览器后退恢复阅读位置和系统“减少动态效果”偏好。

### 回退本次改版

`site-v1.2` 指向改版前的 `11e6b65`，`site-v1.3` 指向本次发布。用 `git diff --stat site-v1.2..site-v1.3` 查看改动范围。分步提交：`150883a` 全站主题和导航，`c2e69a0` 靛蓝配色与首页布局，`b07782d` 首页语言切换，`a067d82` 对齐旧版移动端文章布局。

在已同步的 `main` 上，先确认没有其他已暂存或未提交的已跟踪文件改动，再按以下步骤创建反向提交。范围止于 `site-v1.3`，不会将后续发布的文章纳入回退。

```sh
git fetch origin --tags
git switch main
git pull --ff-only
git status --short
git revert --no-commit site-v1.2..site-v1.3
git diff --cached --stat
npm run build
git commit -m "revert: restore the site-v1.2 frontend"
git push origin main
```

若遇到冲突，可用 `git revert --abort` 取消正在进行的回退。以上流程保留提交历史，无需强制推送。

## 1.2

修复 GitHub Pages 上直接访问或刷新文章列表、文章详情页时显示 404 的问题。
构建时自动生成与首页入口一致的 `404.html`，由 Vue Router 按原始 URL 渲染页面，保留现有 history 路由和文章链接。

GitHub Pages 的回退响应仍使用 HTTP 404 状态码，但浏览器中会正常显示对应页面；不存在的路由或文章仍显示站内 404 页面。

## 1.1

顶部导航栏，文章页加入悬停动效。

## 1.0

完成基础设计。
