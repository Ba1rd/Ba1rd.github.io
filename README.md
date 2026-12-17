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

## 文章配图

每篇文章在 `public/images/` 下单独建一个以文章标题命名的文件夹。图片按 `标题-编号.扩展名` 命名，编号从 `01` 开始，保留原格式。正文中使用从 `/images/` 开始的路径，图片前后各留一行空行：

```md
![替代文字](/images/文章标题/文章标题-01.jpg "在这里写图注")

![](/images/文章标题/文章标题-02.jpg "")
```

方括号内是供读屏或加载失败时使用的替代文字。路径后的双引号内是图片下方的图注，留空时不占位置。图片逐张居中、等比显示，随屏幕宽度缩小，接近阅读位置时才加载。与文字混排的行内图片仍按普通 Markdown 显示。

## 网站版本与回退

网站采用「主版本.次版本」。整体界面大改时主版本加一、次版本归零；同一代界面的小更新只递增次版本。例如，2.3 之后的小更新为 2.4，下一次整体改版为 3.0。一次发布中的分步提交共用一个版本号。

| 版本 | Git 标签 | 原标签 | 发布内容 |
| --- | --- | --- | --- |
| 2.4 | `site-v2.4` | — | Markdown 文章配图、图注与《我还有几片扬州的秋天》六张原图 |
| 2.3 | `site-v2.3` | `site-v1.6` | 英文名、版权署名、文章语言提示及版本号校正 |
| 2.2 | `site-v2.2` | `site-v1.5` | 首页留白、导航对齐及书本图标 |
| 2.1 | `site-v2.1` | `site-v1.4` | 导航、配色、联系方式及协作署名 |
| 2.0 | `site-v2.0` | `site-v1.3` | 整体改版，加入双语首页和夜间模式 |

旧标签保留原始发布记录。2.0 至 2.2 的新旧标签指向相同提交，检出历史快照时页脚仍显示当时的旧编号。2.3 包含页脚和版本说明的校正，这次校正不另计一次小更新。

### 回退示例：从 2.4 恢复至 2.3

在 `main` 上确认没有其他暂存或已跟踪文件的改动。以下命令会撤销配图和框架两次提交，恢复 2.3 的文章、框架和版本说明。若只需撤下扬州一文的六张照片，改用 `git revert --no-commit site-v2.4`，保留框架的配图功能。

```sh
git fetch origin --tags
git switch main
git pull --ff-only
git status --short
git revert --no-commit site-v2.3..site-v2.4
git diff --cached --name-only
npm run build
git commit -m "revert: restore site-v2.3"
git push origin main
```

回退其他版本时，按「目标标签..当前标签」替换范围，先用 `git diff --stat 目标标签..当前标签` 核对改动。若遇到冲突，可用 `git revert --abort` 取消正在进行的回退。

## 2.3 · 英文名、版权署名与文章语言提示

- `02e75ea`：英文首页标题、英文标签页标题和全站版权署名统一使用 `src/data/profile.ts` 中的 `englishName`（Baird）。中文首页仍显示「我是焦海洋。」。
- `9efb456`：英文首页的文章入口改为「Articles (Chinese)」，提示文章以中文撰写。中文导航仍为「我的文章」。

## 2.2 · 首页留白、导航与标签页图标

- `db0f0dd`：中英文首页在标题和联系方式之间留白。顶栏移除姓名，左侧为首页和我的文章，右侧为明暗模式和语言切换。文章页保留语言按钮的位置，仅首页可切换语言。
- `0bfeb4d`：标签页改用无文字的书本图标。矢量图标和多尺寸备用图标分别为 `public/favicon.svg`、`public/favicon.ico`。更换时同步更新两份文件和 `index.html` 中的版本参数。

## 2.1 · 导航、联系入口与协作署名

- 顶栏采用姓名文字，日间和夜间都使用墨蓝、雾灰与琥珀色。夜间模式在左，语言按钮在右。文章页的语言按钮保留原位并停用，文章仍按原文显示。
- 首页提供独立的 163 邮箱和 Gmail 链接，地址维护在 `src/data/profile.ts`。研究兴趣在中文模式显示「Skill 自进化」，在英文模式显示「Skill Self Evolution」。
- `c34e866` 添加 Codex 联合署名规则与提交钩子；`676b402` 调整导航与主题；`5e1cc27` 更新邮箱与研究兴趣。

从 2.1 回退到 2.0 时，使用 `c34e866..site-v2.1` 可保留联合署名规则。若使用完整范围 `site-v2.0..site-v2.1`，请按「AI 协作开发」中的说明恢复默认钩子路径。

## 2.0 · 整体改版、靛蓝主题与双语首页

- 首页 `/`：桌面双栏、窄屏单栏。用右上角 `EN` / `中文` 切换语言。原始资料仍在 `src/data/profile.ts`，翻译映射在 `src/homeLanguage.ts`，新增条目缺少译文时显示原文。
- 文章列表 `/articles` 和详情 `/articles/:slug`：保留中文、原有排版与链接。首页页脚的文章标题也使用原文。返回首页时恢复上次选择的语言。
- 右上角月亮 / 太阳按钮控制全站夜间模式。默认中文、浅色。浏览器分别以 `home-language` 和 `theme` 保存偏好。配色集中在 `src/style.css` 的 `:root` 和 `:root[data-theme="dark"]`，首页布局在 `src/views/HomeView.vue`。
- 支持键盘跳至正文、浏览器后退恢复阅读位置和系统“减少动态效果”偏好。

`site-v1.2` 指向改版前的 `11e6b65`，`site-v2.0` 指向本次改版的 `28ae736`。分步提交：`150883a` 全站主题和导航，`c2e69a0` 靛蓝配色与首页布局，`b07782d` 首页语言切换，`a067d82` 对齐旧版移动端文章布局。

## 1.2

修复 GitHub Pages 上直接访问或刷新文章列表、文章详情页时显示 404 的问题。
构建时自动生成与首页入口一致的 `404.html`，由 Vue Router 按原始 URL 渲染页面，保留现有 history 路由和文章链接。

GitHub Pages 的回退响应仍使用 HTTP 404 状态码，但浏览器中会正常显示对应页面；不存在的路由或文章仍显示站内 404 页面。

## 1.1

顶部导航栏，文章页加入悬停动效。

## 1.0

完成基础设计。
