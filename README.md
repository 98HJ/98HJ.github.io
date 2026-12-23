# 个人学术主页 · Personal Academic Homepage

为**博士 / 研究者**打造的编辑时尚风个人网站。纯静态 HTML/CSS/JS,**无需构建步骤**,原生支持**中英双语切换**与**深色 / 浅色主题切换**,可托管到 GitHub Pages。

## 目录结构

```
personal-website/
├── index.html          # 主页面(双语用 .lang-zh / .lang-en 区分)
├── css/style.css       # 样式表(主色在 :root 的 --accent)
├── js/main.js          # 交互:语言切换 / 移动端菜单 / 导航高亮 / 滚动渐显
├── assets/             # 放头像 photo.jpg
├── blog/               # 笔记/博客
│   ├── index.html      # 归档页
│   ├── post-1.html     # 示例文章 1(数字时尚)
│   └── post-2.html     # 示例文章 2(可穿戴系统)
├── .nojekyll           # 让 GitHub Pages 跳过 Jekyll 处理
└── README.md
```

## 替换成你自己的内容

### 1. 姓名与基本信息
按需更新 `index.html` 里的院系、研究方向、邮箱、GitHub / ORCID / Web of Science 链接（姓名已设为 花健 / Jian Hua）。
双语内容成对出现,改时两种语言都改,保持对称。

### 2. 研究兴趣(#research)
`index.html` 的 `<section id="research">` 内,每个 `.card` 是一张卡片,可复制增减(建议 3–4 个)。

### 3. 论文列表(#publications)
期刊论文放在 `index.html` 的 `#pubList`，会议论文放在 `#conferenceList`。在相应列表中按卷期或会议年份倒序添加一条 `<li class="pub">`，保留唯一 id。两组各自超过四篇时，`js/publications.js` 自动开启检索和分页。

中文标签使用 2025 年中科院期刊分区表大类分区，英文标签使用 2025 年 JIF 对应的 JCR 分区。逐刊核对两个体系，分别填写 `.pub-rank` 内的 `.lang-zh` 和 `.lang-en`。

### 4. 头像
头像以 base64 data URI 形式存放在 `assets/avatar.js`(由脚本从 `assets/photo.jpg` 生成,`index.html` 末尾引入后注入 `id="siteAvatar"` 的 `<img>`)。纯静态托管无需单独上传图片二进制。
如需更换:把新照片放进 `assets/photo.jpg`,用 Pillow 重新生成 `assets/avatar.js` 即可(见仓库内 `_gen_avatar_js.py`)。

### 5. 改主题色
`css/style.css` 的 `:root` 里改 `--accent`(默认赤陶 `#a85a3c`)即可换配色;深色主题配色在 `[data-theme="dark"]` 块中,可一并调整。
右上角 ☀ / 🌙 按钮切换深 / 浅色,选择会被记住(localStorage),未手动设定时跟随系统偏好。

### 6. 写新笔记
复制 `blog/post-1.html` 改标题与内容;别忘了在主页「笔记」区块和 `blog/index.html` 各加一张卡片。

联系方式中的中英文简历位于 `assets/Jian-Hua-CV-zh.pdf` 和 `assets/Jian-Hua-CV-en.pdf`。

## 本地预览

```bash
python -m http.server 8000   # 然后访问 http://localhost:8000
```

## 部署到 GitHub Pages

1. 在 GitHub 新建仓库(个人主页用 `yourname.github.io`,否则用任意仓库名)。
2. 进入本目录执行:
   ```bash
   git init
   git add -A
   git commit -m "init personal site"
   git branch -M main
   git remote add origin https://github.com/你的用户名/仓库名.git
   git push -u origin main
   ```
3. 仓库 Settings → Pages → Source 选 `main` 分支根目录 → Save。
4. 几分钟后访问 `https://你的用户名.github.io`(项目仓库则为 `https://你的用户名.github.io/仓库名`)。

> 本项目已含 `.nojekyll`,确保 `blog/` 等带下划线路径被正常托管。
> 提示:GitHub Pages 项目站点的根路径是 `/仓库名/`,本站点全部使用相对路径,无需额外改动。
