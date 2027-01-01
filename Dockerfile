FROM node:26-alpine AS build
ARG NPM_REGISTRY=https://registry.npmjs.org/
ARG NPM_AUTH=
WORKDIR /app
COPY package*.json ./
RUN if [ -n "$NPM_AUTH" ]; then printf 'registry=%s\n//%s:_auth=%s\nalways-auth=true\n' "$NPM_REGISTRY" "${NPM_REGISTRY#*//}" "$NPM_AUTH" > .npmrc; fi \
 && npm ci && rm -f .npmrc
COPY . .
RUN npm run build

FROM nginxinc/nginx-unprivileged:stable-alpine-slim
USER root
RUN apk upgrade --no-cache
USER 101
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
