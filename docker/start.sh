#!/usr/bin/env bash

set -e

# 进入脚本所在目录（docker 目录）
cd "$(dirname "$0")"

# 从当前目录下的 .env.example 中加载环境变量
if [ -f ".env.example" ]; then
  # 导出所有变量（忽略注释和空行）
  export $(grep -v '^#' .env.example | grep -v '^\s*$' | xargs) || true
fi

# 如果没有显式设置 EXPOSE_PORT，则默认等于 PORT（再不行就 3000）
if [ -z "$EXPOSE_PORT" ]; then
  if [ -n "$PORT" ]; then
    export EXPOSE_PORT="$PORT"
  else
    export PORT=3000
    export EXPOSE_PORT=3000
  fi
fi

echo "使用的容器内部端口 PORT=${PORT:-3000}"
echo "使用的宿主机暴露端口 EXPOSE_PORT=${EXPOSE_PORT}"

# 启动 docker compose 编排
docker compose up -d --build

