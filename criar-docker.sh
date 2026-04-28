#!/bin/bash

RM="RM564339"

echo "Criando rede Docker..."
docker network create rede-dimdim-$RM

echo "Criando volume Docker..."
docker volume create volume-redis-$RM

echo "Criando container do banco Redis..."
docker run -d \
--name banco-dimdim-$RM \
--network rede-dimdim-$RM \
-e REDIS_DATABASE=dimdim \
-p 6379:6379 \
-v volume-redis-$RM:/data \
redis:7-alpine \
redis-server --appendonly yes

echo "Criando container da API Node.js..."
MSYS_NO_PATHCONV=1 docker run -d \
--name api-dimdim-$RM \
--network rede-dimdim-$RM \
-e DB_HOST=banco-dimdim-$RM \
-p 3000:3000 \
-v /c/Users/labsfiap/cp2-docker-dimdim:/app \
-w /app \
node:20-alpine \
sh -c "npm install && node app.js"

echo "Projeto iniciado com sucesso!"
echo "Acesse no navegador: http://localhost:3000"