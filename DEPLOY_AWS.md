# Publicación en una nueva EC2 Ubuntu

## Requisitos
Instancia Ubuntu con acceso SSH, Docker Engine y plugin Docker Compose. En el Security Group, autoriza TCP/22 solo desde tu IP y TCP/80 desde el público o la red del curso, según corresponda.

## Clonar y levantar

```bash
sudo apt-get update
sudo apt-get install -y git
# Instala Docker Engine y Compose según la guía oficial de Docker para Ubuntu
 git clone <URL_DEL_REPOSITORIO>
cd WebNexusTopTen
sudo docker compose up -d --build
sudo docker compose ps
curl -i http://localhost/
```

Abre `http://<IP-PUBLICA-EC2>/`. No es necesario exponer 8080: el host publica puerto 80 hacia el contenedor. Si cambias la IP o reinicias la instancia, comprueba DNS/IP pública y reglas de entrada.

## Actualizar

```bash
git pull
sudo docker compose up -d --build
sudo docker compose ps
```

## Logs y parada

```bash
sudo docker compose logs -f web
sudo docker compose down
```

Para HTTPS de uso real, coloca un proxy con TLS o un balanceador/certificado delante; no envíes credenciales por HTTP. La aplicación no requiere variables secretas ni base de datos.
