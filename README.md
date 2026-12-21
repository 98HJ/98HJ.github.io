# 花健 · Jian Hua

个人学术主页，使用原生 HTML、CSS 和 JavaScript，无需构建。主页和笔记目录支持中英文切换，文章保留中文原文。主题偏好保存在本地浏览器。

## 发布

解压后将本目录内的文件和文件夹上传到 98HJ/98HJ.github.io 的发布分支根目录。保留原仓库其他文件，确保 index.html 位于根目录。建议通过分支预览差异后合并。部署后访问 https://98hj.github.io/ 。

## 维护

- 在 index.html 更新个人介绍、动态、ORCID 和联系方式，同时更新页面头部的结构化数据。
- 在 blog/ 添加文章时同步维护 blog/index.html、首页精选笔记与 sitemap.xml。文章的 Giscus 评论使用原有 pathname 映射，改动路径会影响关联。
- assets/jian-hua.jpg 是原主页内嵌头像。样式和脚本分别位于 css/style.css 和 js/main.js。
- 点赞仅提供本地反馈，无后台统计。评论由访客点击后加载，依赖 GitHub Discussions 与 Giscus 服务。