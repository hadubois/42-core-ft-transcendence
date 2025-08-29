FROM node:22-alpine

WORKDIR /app


RUN npm init -y \
	nmp i better-sqlite3 dotenv \
	nmp i -D typescrept @types/better-sqlite3 ts-node \
	npx tsc --init

RUN addgroup -S db && adduser -S sb -G db -u 1000 \
	mkdir -p data

COPY  package.json ./
RUN npm ci --omit=dev

RUN chown -R db:db /app


CMD ["node", "dist/server.js"]