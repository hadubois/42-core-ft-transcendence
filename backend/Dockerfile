FROM node:22-alpine

WORKDIR /app

RUN apk update \
	&& apk add --no-cache ca-certificates openssl sqlite sqlite-dev python3 make g++ \
	&& addgroup -S db && addgroup node db \
	&& mkdir -p /app/data /app/certs && chown -R node:db /app \
	&& ln -s /app/certs /certs


COPY package*.json	./
# COPY ./src/server/initServer.js ./
# COPY ./src/server/HandleWss.js ./
# COPY ./src/server/routes.js ./
# COPY ./src/server/ChatHandler.js ./

# RUN mkdir -p ./game/
# COPY ./src/server/game/* ./game/

RUN	npm ci

COPY tsconfig.json	./
COPY /src 			./src

RUN	npm run build \
	&& npm prune --omit=dev \
	&& npm cache clean --force

COPY entrypoint.sh 	./entrypoint.sh
RUN set -eux; \
    sed -i 's/\r$//' /app/entrypoint.sh; \
    sed -i '1s/^\xEF\xBB\xBF//' /app/entrypoint.sh;


RUN chmod +x entrypoint.sh && chown node:db ./entrypoint.sh \
	&& chown -R node:db /app/certs && chown -R node:db /app


USER node
EXPOSE 443
ENTRYPOINT [ "/app/entrypoint.sh" ]

CMD [ "node", "src/server/initServer.js" ]
