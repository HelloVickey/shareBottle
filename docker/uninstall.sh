#!/usr/bin/env bash

set -e

# 进入脚本所在目录（docker 目录）
cd "$(dirname "$0")"

# 从当前目录下的 .env.example 中加载环境变量（保证和 start.sh 使用同一套变量）
if [ -f ".env.example" ]; then
  export $(grep -v '^#' .env.example | grep -v '^\s*$' | xargs) || true
fi

echo "停止并移除 sharebottle 相关容器、网络、镜像和数据卷..."

# 停止并清理 docker compose 编排
docker compose down --rmi local --volumes

