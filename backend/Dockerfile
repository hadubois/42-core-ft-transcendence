FROM node:22-alpine

WORKDIR /app

RUN apk update \
	&& apk add --no-cache ca-certificates openssl sqlite sqlite-dev python3 make g++ \
	&& addgroup -S db && addgroup node db \
	&& mkdir -p /app/data /app/certs && chown -R node:node /app \
    && openssl req -x509 -nodes -days 365 \
      -newkey rsa:2048 \
      -keyout /app/certs/server.key \
      -out /app/certs/server.crt \
      -subj "/C=FR/ST=IDF/L=Paris/O=42/OU=Student/CN=localhost" \
	&& ln -s /app/certs /certs


COPY package*.json	./
COPY ./src/server/initServer.js ./
COPY ./src/server/handleWss.js ./
COPY ./src/server/routes.js ./
RUN	npm ci

COPY tsconfig.json	./
COPY /src 			./src

RUN	npm run build \
	&& npm prune --omit=dev \
	&& npm cache clean --force

COPY entrypoint.sh 	./entrypoint.sh

RUN chmod +x entrypoint.sh && chown node:node ./entrypoint.sh \
	&& chown -R node:node /app/certs


USER node
EXPOSE 443
ENTRYPOINT [ "/app/entrypoint.sh" ]


CMD [ "node", "src/server/initServer.js" ]