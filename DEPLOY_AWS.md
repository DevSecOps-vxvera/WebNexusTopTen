# Despliegue junto a Nexus API en la misma EC2

Este taller puede compartir la instancia que ya ejecuta `nexus-api-lab`. El sitio existente publica el puerto **80** del host; el taller publica **8081**. Cada aplicación usa su propio proyecto Docker Compose. No detengas ni recrees el proyecto `nexus-api-lab`.

## Requisitos

- EC2 Ubuntu con Docker Engine y Docker Compose instalados.
- Acceso SSH a la instancia.
- Security Group con TCP/22 limitado a tu IP. Para el taller, agrega TCP/8081 solo desde las IP autorizadas de la clase o desde tu red. No abras 8080: ese es el puerto interno del contenedor.

## 1. Confirma que Nexus API sigue funcionando

Entra por SSH y comprueba el servicio actual:

```bash
cd ~/nexus-api-lab
sudo docker compose ps
curl -i http://localhost/
curl http://localhost/api/healthz
```

Debe aparecer el sitio web en el puerto 80 y la API con estado saludable. No ejecutes `docker compose down` en esta carpeta.

## 2. Clona y levanta el taller

Desde la carpeta personal del usuario Ubuntu:

```bash
cd ~
git clone https://github.com/DevSecOps-vxvera/WebNexusTopTen.git
cd WebNexusTopTen
printf 'WEB_PORT=8081\n' > .env
sudo docker compose -p webnexustopten up -d --build
sudo docker compose -p webnexustopten ps
```

`WEB_PORT` solo cambia el puerto publicado por el taller. El valor predeterminado es 80 para instalaciones independientes. El archivo `.env` de EC2 está ignorado por Git y se conserva al actualizar el proyecto.

## 3. Verifica ambos servicios

En la EC2:

```bash
curl -I http://localhost/
curl http://localhost/api/healthz
curl -I http://localhost:8081/
sudo docker compose -p webnexustopten ps
```

Desde un navegador, abre `http://<IP-PUBLICA-O-DNS-DE-LA-EC2>:8081/` para el taller. Nexus API continúa en `http://<IP-PUBLICA-O-DNS-DE-LA-EC2>/`. La dirección `172.31.x.x` es privada; usa la IPv4 pública o el DNS público que muestra AWS.

## Actualizar el taller

```bash
cd ~/WebNexusTopTen
git pull
sudo docker compose -p webnexustopten up -d --build
sudo docker compose -p webnexustopten ps
```

No borres `.env`; debe seguir indicando `WEB_PORT=8081` en esta instancia.

## Logs y parada del taller

```bash
cd ~/WebNexusTopTen
sudo docker compose -p webnexustopten logs -f web
sudo docker compose -p webnexustopten down
```

La orden `down` de esta sección solo detiene el taller. No la ejecutes desde `~/nexus-api-lab`.

## HTTPS

El taller y la API actual se sirven por HTTP. Para HTTPS de uso real, coloca un proxy inverso con TLS o un balanceador con certificado delante de ambos servicios. No envíes credenciales ni datos sensibles por HTTP.

El taller es estático: no requiere variables secretas, base de datos ni un puerto público para la API simulada.
