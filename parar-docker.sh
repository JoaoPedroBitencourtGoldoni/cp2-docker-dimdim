#!/bin/bash

RM="RM564339"

docker rm -f api-dimdim-$RM
docker rm -f banco-dimdim-$RM

echo "Containers removidos com sucesso!"