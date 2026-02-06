FROM node:20-alpine

WORKDIR /app

# 启用 corepack 并使用国内镜像源
RUN corepack enable \
  && npm config set registry https://registry.npmmirror.com

# 先只拷贝依赖声明，利用缓存加速构建
COPY package.json pnpm-lock.yaml ./

# 使用 pnpm 安装生产依赖
RUN pnpm install --prod --frozen-lockfile

# 再拷贝项目全部代码
COPY . .

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

# 使用 Node 直接启动服务（依旧是 server.js）
CMD ["node", "server.js"]
