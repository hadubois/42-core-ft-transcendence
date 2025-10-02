FROM node:22-alpine AS frontend_builder
WORKDIR /web
RUN apk add --no-cache python3 make g++
COPY ./frontend/package*.json ./
RUN npm ci
COPY ./frontend/ ./
RUN npm run build

FROM node:22-alpine

WORKDIR /app

RUN apk update \
	&& apk add --no-cache ca-certificates openssl sqlite sqlite-dev python3 make g++ \
	&& addgroup -S db && addgroup node db \
	&& mkdir -p /app/data /app/certs && chown -R node:db /app \
	&& ln -s /app/certs /certs

COPY backend/package*.json ./ 
RUN npm ci

COPY backend/tsconfig.json ./ 
COPY backend/src ./src

RUN npm run build \
	&& npm prune --omit=dev \
	&& npm cache clean --force

COPY backend/entrypoint.sh ./entrypoint.sh
RUN set -eux; \
    sed -i 's/\r$//' /app/entrypoint.sh; \
    sed -i '1s/^\xEF\xBB\xBF//' /app/entrypoint.sh

RUN chmod +x entrypoint.sh && chown node:db ./entrypoint.sh \
	&& chown -R node:db /app/certs && chown -R node:db /app

RUN mkdir -p /app/public
COPY --from=frontend_builder /web/dist /app/public/dist
COPY --from=frontend_builder /web/index.html /app/public/index.html
COPY --from=frontend_builder /web/public /app/public/public
COPY --from=frontend_builder /web/i18n /app/public/i18n

USER node
EXPOSE 443
ENTRYPOINT [ "/app/entrypoint.sh" ]
CMD [ "node", "src/server/initServer.js" ]
