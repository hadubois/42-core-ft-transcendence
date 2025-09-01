FROM node:20-alpine

WORKDIR /app

RUN apk add --no-cache openssl sqlite python3 make g++ && \
	addgroup -S db && adduser -S db -G db -u 1000 && \
	mkdir -p /app/data /app/certs && chown -R db:db /app 

COPY package*.json	./
RUN	npm ci

COPY tsconfig.json	./
COPY src 			./src


RUN	npm run build \
	&& npm prune --omit=dev \
	&& rm -rf src \
	&& npm cache clean --force

COPY entrypoint.sh 	./entrypoint.sh
RUN chmod +x entrypoint.sh && chown db:db ./entrypoint.sh

USER db

ENTRYPOINT [ "/app/entrypoint.sh" ]

# CMD [ "node", "dist/server.js" ]