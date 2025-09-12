FROM node:18-alpine

WORKDIR /app

# config ssl
RUN apk add --no-cache openssl
RUN mkdir /certs && \
    openssl req -x509 -nodes -days 365 \
      -newkey rsa:2048 \
      -keyout /certs/server.key \
      -out /certs/server.crt \
      -subj "/C=FR/ST=IDF/L=Paris/O=42/OU=Student/CN=localhost" \
	&& chown -R node:db /certs

# config npm
COPY package.json ./
COPY package-lock.json ./
RUN npm install --production

# include src files in /app/
COPY initServer.js ./
COPY handleWss.js ./
COPY routes.js ./

# run serv
EXPOSE 443
ENTRYPOINT ["node", "initServer.js"]