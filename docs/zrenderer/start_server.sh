#/bin/sh

echo "Starting Zrenderer Server for ROGGT (thROG)"

## Local
cd D:\Work\Workspace\MiiXel2\GinReab\ggtdata
docker run -d --name zrenderer -v ./accesstokens.conf:/zren/accesstokens.conf -v ./zrenderer.docker.conf:/zren/zrenderer.conf -v "D:\Work\Workspace\MiiXel2\GinReab\ggtdata\output\zout":/zren/output -v "D:\Work\Workspace\MiiXel2\GinReab\ggtdata\output":/zren/resources -p 11011:11011 thanakit/rovis:0.2

## Server
sudo docker run -d --name rorender \
  -v /usr/app/rovisual/be/accesstokens.conf:/zren/accesstokens.conf \
  -v /usr/app/rovisual/be/zrenderer.docker.conf:/zren/zrenderer.conf \
  -v /usr/app/rovisual/be/output:/zren/output \
  -v /usr/app/rovisual/rodata:/zren/resources \
  -p 8080:11011 \
  thanakit/rovis:0.2

