FROM node:26-alpine AS build
ARG NPM_REGISTRY=https://registry.npmjs.org/
ARG NPM_AUTH=
WORKDIR /app
COPY package*.json ./
RUN if [ -n "$NPM_AUTH" ]; then printf 'registry=%s\n//%s:_auth=%s\nalways-auth=true\n' "$NPM_REGISTRY" "${NPM_REGISTRY#*//}" "$NPM_AUTH" > .npmrc; fi \
 && npm ci && rm -f .npmrc
COPY . .
RUN npm run build

FROM nginx:stable-alpine-slim
RUN apk upgrade --no-cache \
 && sed -i -e '/^user /d' -e 's#^pid .*#pid /tmp/nginx.pid;#' /etc/nginx/nginx.conf \
 && chown -R 101:101 /var/cache/nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
USER 101
EXPOSE 8080
