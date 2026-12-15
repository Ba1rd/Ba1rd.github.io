# 网站维护约定

- 按功能拆分提交，逐一暂存相关文件，提交前检查 `git diff --cached --name-only`。不要用 `git add .` 或 `git add -A` 把本地草稿带入提交。
- 个人资料和文章只在用户明确要求时修改。未获发布授权的文章保留在本地，不提交源文件、预览副本或构建产物。
- 首页支持中文和英文，文章列表和正文保持中文原文及原有排版。修改前端后运行 `npm run build`，检查桌面、窄屏及夜间模式。
- 网站版本采用「主版本.次版本」。整体界面大改时主版本加一、次版本归零；同一代界面的小更新只递增次版本。按发布计数，分步提交和校正版本号本身不另升版本。
- 发布时同步 `src/components/Footer.vue` 的 `frameworkVersion`、`README.md` 的版本说明与回退方式，以及 `site-v主版本.次版本` 标签。保留已发布的旧标签。

## Codex 联合署名

每个 Codex 参与的提交都保留原作者，并在提交说明末尾空一行，加入且仅加入一次：

```text
Co-authored-by: Codex <noreply@openai.com>
```

优先使用 `.githooks/commit-msg` 自动添加。若当前克隆未启用钩子或运行环境缺少 Codex 会话标识，请使用 `git commit --trailer "Co-authored-by: Codex <noreply@openai.com>"` 显式添加。用 `git log -1 --format=%B` 验证署名后再推送。不得给纯人工提交补签或为署名改写已发布历史。
