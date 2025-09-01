FROM node:22-alpine

WORKDIR /app

RUN apk update \
	&& apk add --no-cache ca-certificates openssl sqlite sqlite-dev python3 make g++ \
	&& addgroup -S db && addgroup node db \
	&& mkdir -p /app/data /app/certs && chown -R node:db /app 

COPY package*.json	./
RUN	npm ci

COPY tsconfig.json	./
COPY /src 			./src

RUN	npm run build \
	&& npm prune --omit=dev \
	&& npm cache clean --force

COPY entrypoint.sh 	./entrypoint.sh
RUN chmod +x entrypoint.sh && chown node:db ./entrypoint.sh

USER node

ENTRYPOINT [ "/app/entrypoint.sh" ]

# CMD [ "node", "dist/server.js" ]
CMD [ "sh" ]
