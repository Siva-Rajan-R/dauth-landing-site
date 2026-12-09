# -------------------------
# Stage 1 - Build Landing App
# -------------------------
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

ARG VITE_CONSOLE_URL=""
ARG VITE_BACKEND_URL=""
ENV VITE_CONSOLE_URL=$VITE_CONSOLE_URL
ENV VITE_BACKEND_URL=$VITE_BACKEND_URL

RUN npm run build

# -------------------------
# Stage 2 - Serve via Nginx
# -------------------------
FROM nginx:alpine

RUN rm -rf /usr/share/nginx/html/*

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

COPY docker-entrypoint.sh /docker-entrypoint.sh
RUN sed -i 's/\r$//' /docker-entrypoint.sh && chmod +x /docker-entrypoint.sh

EXPOSE 80

ENTRYPOINT ["/docker-entrypoint.sh"]
CMD ["nginx", "-g", "daemon off;"]
