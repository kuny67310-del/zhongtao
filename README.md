<<<<<<< HEAD
# 中涛通信（ZHTEL）企业官网

基于 Next.js 14（App Router）+ TypeScript + Tailwind CSS 构建的静态企业官网，全站静态生成（SSG），可直接部署至 Vercel 免费计划。

## 技术栈

- Next.js 14.2（App Router）
- React 18 + TypeScript
- Tailwind CSS 3.4

## 快速开始

```bash
# 安装依赖
npm install

# 本地开发
npm run dev
# 打开 http://localhost:3000

# 构建（静态导出到 out/ 目录）
npm run build
```

## 目录结构

```
zhtel-web/
├── app/                 # 页面（App Router）
│   ├── layout.tsx       # 全局布局（Header/Footer）
│   ├── page.tsx         # 首页
│   ├── products/        # 产品与服务（含 [slug] 动态详情）
│   ├── solutions/       # 行业解决方案
│   ├── developers/      # 开发者中心
│   ├── about/           # 关于我们 + 资质荣誉
│   ├── news/            # 新闻动态（含 [slug] 详情）
│   ├── contact/         # 联系我们
│   ├── privacy/         # 隐私政策
│   ├── sitemap.ts       # sitemap.xml
│   └── robots.ts        # robots.txt
├── components/          # 复用组件（UI、表单）
├── content/             # 内容数据（文案与结构化数据）
├── public/images/       # 图片素材
├── tailwind.config.ts
├── tsconfig.json
└── next.config.mjs      # output: export 静态导出
```

## 内容数据说明

所有页面内容均来自 `content/` 目录下的结构化数据文件，修改文案无需改动页面代码：

- `site.ts` —— 品牌、导航、联系方式
- `company.ts` —— 公司简介、能力、数据看板、资质、历程
- `products.ts` —— 四大业务板块与产品线
- `solutions.ts` —— 行业解决方案
- `news.ts` —— 新闻动态
- `developers.ts` —— 开发者中心 API 概览

> 说明：网站文案、业务数据与图片内容可统一在 `content/` 与 `public/images/` 中维护，无需改动页面代码。

## 部署到 Vercel

1. 将项目推送到 Git 仓库；
2. 在 Vercel 导入该仓库，框架自动识别为 Next.js；
3. 在域名设置中绑定 `zhtel.com`，自动签发 HTTPS 证书；
4. 每次 `git push` 自动触发构建与部署。
=======
# zhongtao
>>>>>>> e9ee72f0767bea59b0ef570b5f55fca2fc59a6cb
