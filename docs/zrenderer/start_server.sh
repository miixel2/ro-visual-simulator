#/bin/sh

echo "Starting Zrenderer Server for ROGGT (thROG)"

sudo docker run -d --name rorender \
  -v /usr/app/rovisual/be/accesstokens.conf:/zren/accesstokens.conf \
  -v /usr/app/rovisual/be/zrenderer.docker.conf:/zren/zrenderer.conf \
  -v /usr/app/rovisual/be/output:/zren/output \
  -v /usr/app/rovisual/rodata:/zren/resources \
  -p 8080:11011 \
  thanakit/rovis:0.2

