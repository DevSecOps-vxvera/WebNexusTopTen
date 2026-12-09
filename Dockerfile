FROM nginxinc/nginx-unprivileged:1.27-alpine
COPY nginx/default.conf /etc/nginx/conf.d/default.conf
COPY index.html README.md OWASP_REFERENCIAS.md SAST_DAST_GUIDE.md /usr/share/nginx/html/
COPY assets /usr/share/nginx/html/assets
COPY dominios /usr/share/nginx/html/dominios
EXPOSE 8080
