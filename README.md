# Ba1rd Personal Website

我的个人网站。

## License

本项目采用根目录 `LICENSE` 中的 Personal Use License。

仅允许个人、非商业地运行未经修改的副本。未经版权所有者事先书面许可，不得复制、修改、分发、再授权、销售，或将本项目用于任何商业产品或服务。

访问地址：

https://ba1rd.github.io

## 1.2

修复 GitHub Pages 上直接访问或刷新文章列表、文章详情页时显示 404 的问题。
构建时自动生成与首页入口一致的 `404.html`，由 Vue Router 按原始 URL 渲染页面，保留现有 history 路由和文章链接。

GitHub Pages 的回退响应仍使用 HTTP 404 状态码，但浏览器中会正常显示对应页面；不存在的路由或文章仍显示站内 404 页面。

## 1.1

顶部导航栏，文章页加入悬停动效。

## 1.0

完成基础设计。
