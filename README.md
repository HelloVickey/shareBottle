## shareBottle 漂流瓶小项目

一个基于 Node.js + Express 的简单「漂流瓶」后端服务，支持：

- **扔瓶子**：`POST /api/throw`
- **捡瓶子**：`GET /api/pick`

前端静态页面在 `public/` 目录下，由后端静态托管。

---

## 本地运行

### 1. 安装依赖

项目已使用 pnpm，建议：

```bash
pnpm install
```

如果没有 pnpm，也可以：

```bash
npm install
```

### 2. 启动服务

```bash
pnpm dev
```

或直接：

```bash
node server.js
```

服务默认监听 `http://localhost:3000`。

---

## 环境变量

服务启动端口可以通过环境变量配置，默认 **3000**：

- **环境变量名**：`PORT`
- **默认值**：`3000`

本地开发可以在项目根目录创建 `.env` 文件，例如：

```env
PORT=3005
```

---

## Docker 部署

项目提供了简单的 Docker 镜像与编排配置，位于 `docker/` 目录：

- `docker/Dockerfile`：构建 Node.js + pnpm 的运行镜像（使用国内镜像源）
- `docker/docker-compose.yml`：容器编排配置
- `docker/.env.example`：Docker 部署使用的环境变量示例
- `docker/start.sh`：读取 `.env.example` 并启动编排
- `docker/uninstall.sh`：停止并卸载编排

### 1. 配置环境变量

编辑 `docker/.env.example`：

```env
# 容器内服务运行端口（与 server.js 中 PORT 一致）
PORT=3000

# 宿主机暴露端口，不设置则默认与 PORT 相同
# EXPOSE_PORT=3000
```

### 2. 启动容器编排

在支持 Bash 的终端（Git Bash / WSL 等）中执行：

```bash
cd docker
bash ./start.sh
```

镜像会使用 **pnpm** 安装依赖，并启动 Node 服务。

### 3. 卸载 / 清理容器

```bash
cd docker
bash ./uninstall.sh
```

这会停止并移除相关容器、网络、本地镜像及数据卷。

