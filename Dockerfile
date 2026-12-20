# --- Build ---
FROM node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# --- Runtime ---
FROM nginx:stable-alpine

# Backend address that nginx proxies /api to (override with `docker run -e BACKEND_URL=...`)
ENV BACKEND_URL=http://host.docker.internal:8080
# Substitute only this variable in the template, leaving nginx's own $variables alone
ENV NGINX_ENVSUBST_FILTER=^BACKEND_URL$

COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
