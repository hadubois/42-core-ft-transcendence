FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build


FROM nginx:stable-alpine AS runner

COPY --from=builder /app/dist /usr/share/nginx/html/dist
COPY --from=builder /app/index.html /usr/share/nginx/html/index.html
COPY --from=builder /app/public /usr/share/nginx/html/public


EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
