# WebNexus OWASP Top 10 Lab

Laboratorio web educativo estático en español para OWASP Top 10:2025 y referencias OWASP ASVS 5.0. Incluye diez páginas independientes, actividades de lectura de código (SAST), flujo manual tipo DAST simulado, alternativas de remediación con retroalimentación y progreso local.

## Ejecutar localmente

```bash
docker compose up -d --build
```

Abrir `http://localhost/`. Ver estado: `docker compose ps`; logs: `docker compose logs -f web`; detener: `docker compose down`.

Sin Docker, sirve la carpeta con un servidor HTTP estático, por ejemplo `python3 -m http.server 8080`; luego abre `http://localhost:8080`.

## Publicar en EC2

Sigue [DEPLOY_AWS.md](DEPLOY_AWS.md). La instancia debe permitir TCP/80 desde el origen requerido. El contenedor sirve estáticos en 8080 interno y expone HTTP puerto 80.

## Estructura

- `index.html`: portada y 10 tarjetas.
- `dominios/a01.html` … `a10.html`: una página por categoría.
- `assets/domains.js`: contenido de los escenarios y ejercicios.
- `Dockerfile`, `docker-compose.yml`, `nginx/`: despliegue.
- `OWASP_REFERENCIAS.md`, `SAST_DAST_GUIDE.md`: referencias y manual.

## Nota didáctica

La página ejecuta simulaciones del lado del navegador; no realiza llamadas a la API ni incluye backend vulnerable. Las referencias ASVS son mapeos orientativos por capítulo; consulta el requisito puntual en la edición oficial. No uses datos reales.
