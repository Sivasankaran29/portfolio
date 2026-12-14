# Static portfolio served by nginx. Choose the design at run time with THEME.
FROM nginxinc/nginx-unprivileged:1.27-alpine
ENV THEME=aurora
COPY deploy/nginx.conf.template /etc/nginx/templates/default.conf.template
COPY site/ /usr/share/nginx/html/
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1:8080/healthz || exit 1
