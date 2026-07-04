# Stardust 部署指南

本项目采用 **前端 Vercel + 后端 Railway + Railway MySQL** 的免费部署方案，无需购买服务器和域名。

---

## 一、前置准备

1. 注册 [GitHub](https://github.com) 账号
2. 注册 [Vercel](https://vercel.com) 账号（可用 GitHub 登录）
3. 注册 [Railway](https://railway.app) 账号（可用 GitHub 登录）
4. 本地安装 Git

---

## 二、推送代码到 GitHub

```bash
# 在项目根目录执行
git init
git add .
git commit -m "feat: Stardust 时尚电商平台"
```

然后到 GitHub 创建一个新仓库（如 `stardust`），按提示推送：

```bash
git remote add origin https://github.com/你的用户名/stardust.git
git branch -M main
git push -u origin main
```

---

## 三、部署后端到 Railway

### 1. 创建项目

1. 登录 [Railway](https://railway.app)，点击 **New Project**
2. 选择 **Deploy from GitHub repo**，选择你的 `stardust` 仓库
3. Railway 会自动检测到 `backend/Dockerfile` 并开始构建

### 2. 添加 MySQL 数据库

1. 在 Railway 项目页面点击 **+ New → Database → Add MySQL**
2. 点击新建的 MySQL 服务，进入 **Variables** 标签页，记下以下变量值：
   - `MYSQLHOST`
   - `MYSQLPORT`
   - `MYSQLUSER`
   - `MYSQLPASSWORD`
   - `MYSQLDATABASE`

### 3. 配置后端环境变量

在 Railway 后端服务的 **Variables** 标签页中添加以下变量：

| 变量名 | 值 |
|--------|-----|
| `SPRING_DATASOURCE_URL` | `jdbc:mysql://<MYSQLHOST>:<MYSQLPORT>/<MYSQLDATABASE>?characterEncoding=UTF-8&allowPublicKeyRetrieval=true&useSSL=false&serverTimezone=Asia/Shanghai` |
| `SPRING_DATASOURCE_USERNAME` | `<MYSQLUSER>` 的值 |
| `SPRING_DATASOURCE_PASSWORD` | `<MYSQLPASSWORD>` 的值 |
| `CORS_ALLOWED_ORIGINS` | （先留空，等前端部署后填入 Vercel 域名） |
| `LOG_LEVEL` | `info` |

> 将 `<MYSQLHOST>` 等替换为 MySQL 服务 Variables 中的实际值。

### 4. 初始化数据库

1. 后端部署成功后，进入 Railway MySQL 服务的 **Query** 标签页
2. 打开项目中的 `backend/sql/init.sql` 文件
3. 复制全部内容粘贴到 Railway Query 中执行
4. 这会创建所有表并插入商品、分类等初始数据

### 5. 验证后端

Railway 会为后端生成一个域名（如 `https://stardust-backend-production.up.railway.app`）。
浏览器访问 `https://你的域名/api/products`，如果返回商品 JSON 数据则后端部署成功。

---

## 四、部署前端到 Vercel

### 1. 导入项目

1. 登录 [Vercel](https://vercel.com)，点击 **Add New → Project**
2. 选择你的 `stardust` GitHub 仓库
3. 配置如下：
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### 2. 配置环境变量

在 Vercel 项目的 **Settings → Environment Variables** 中添加：

| 变量名 | 值 |
|--------|-----|
| `VITE_API_BASE_URL` | `https://你的Railway后端域名/api` |

> 例如：`https://stardust-backend-production.up.railway.app/api`

### 3. 部署

点击 **Deploy**，等待构建完成。Vercel 会生成一个域名（如 `https://stardust.vercel.app`）。

### 4. 回填 CORS 配置

拿到 Vercel 域名后，回到 Railway 后端的 **Variables**，设置：

```
CORS_ALLOWED_ORIGINS=https://你的Vercel域名
```

例如：`https://stardust.vercel.app`

然后 Railway 会自动重新部署后端。

---

## 五、验证

1. 访问 Vercel 前端域名
2. 注册账号 → 浏览商品 → 加入购物车 → 下单支付
3. 确认所有功能正常工作

---

## 六、常见问题

### Q: 前端请求报 CORS 错误？

确认 Railway 后端的 `CORS_ALLOWED_ORIGINS` 环境变量已设置为你的 Vercel 完整域名（含 `https://`，不含尾部 `/`）。

### Q: 后端启动失败，数据库连接超时？

检查 `SPRING_DATASOURCE_URL` 中的 host、port、database 是否与 Railway MySQL 变量一致。确保 `useSSL=false`。

### Q: 商品图片不显示？

图片存储在前端 `public/images` 目录，Vercel 会自动作为静态资源托管。如果图片路径以 `/images/` 开头，Vercel 可直接访问。

### Q: Railway 免费额度用完怎么办？

Railway 每月提供 $5 免费额度（约 500 小时），足够个人项目使用。超出后可升级为 Hobby 计划（$5/月）或迁移到 Render 等平台。

### Q: 如何更新部署？

直接 `git push` 到 GitHub，Vercel 和 Railway 都会自动检测并重新部署。

---

## 七、架构总览

```
用户浏览器
    │
    ▼
Vercel (前端静态托管 + CDN)
    │  VITE_API_BASE_URL → Railway 后端
    ▼
Railway (Spring Boot 后端)
    │  SPRING_DATASOURCE_URL → Railway MySQL
    ▼
Railway MySQL (数据库)
```

| 层级 | 平台 | 免费额度 | 域名示例 |
|------|------|----------|----------|
| 前端 | Vercel | 100GB/月流量 | xxx.vercel.app |
| 后端 | Railway | $5/月额度 | xxx.up.railway.app |
| 数据库 | Railway MySQL | $5/月额度内 | 内网连接 |
