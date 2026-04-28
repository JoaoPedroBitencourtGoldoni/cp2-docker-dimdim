# CP2 Docker - Projeto DimDim

Projeto desenvolvido para o 2º Checkpoint da disciplina DevOps Tools & Cloud Computing.

## Integrante representante
João Pedro Bitencourt Goldoni - RM: 564339
Nathan G.P. Mendes - RM: 564666
Marina Tamagnini Magalhães - RM: 561786
Vitória Maglio - RM: 563509 

## Tecnologias utilizadas
- Docker
- Node.js
- Express
- Redis

## Containers
- api-dimdim-RM564339
- banco-dimdim-RM564339

## Objetivo
Executar uma API com CRUD completo conectada a um banco de dados Redis, utilizando dois containers Docker na mesma rede.

## Como executar

1. Abrir o Docker Desktop

2. Abrir o Git Bash na pasta do projeto

3. Dar permissão ao script:

```bash
chmod +x criar-docker.sh
```

4. Executar o script:

```bash
./criar-docker.sh
```

5. Acessar a API no navegador:

```
http://localhost:3000
```

## Testes de CRUD

### Criar cliente

```bash
curl -X POST http://localhost:3000/clientes \
-H "Content-Type: application/json" \
-d '{"id":"1","nome":"Marina","email":"marina@email.com"}'
```

### Buscar cliente

```bash
curl http://localhost:3000/clientes/1
```

### Atualizar cliente

```bash
curl -X PUT http://localhost:3000/clientes/1 \
-H "Content-Type: application/json" \
-d '{"nome":"Marina Atualizada","email":"marina.atualizada@email.com"}'
```

### Deletar cliente

```bash
curl -X DELETE http://localhost:3000/clientes/1
```

## Verificação no banco Redis

```bash
docker exec -it banco-dimdim-RM564339 redis-cli
```

```bash
HGETALL cliente:1
```

## Comandos Docker utilizados

```bash
docker ps
docker image ls
docker volume ls
docker network ls
```

## Observação

Este projeto não utiliza Dockerfile. Foram utilizadas imagens prontas do Docker Hub.
