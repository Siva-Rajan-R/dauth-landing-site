# -------------------------
# Stage 1 - Build Landing App
# -------------------------
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

ARG VITE_CONSOLE_URL=http://localhost:5175
ENV VITE_CONSOLE_URL=$VITE_CONSOLE_URL

RUN npm run build

# -------------------------
# Stage 2 - Serve via Nginx
# -------------------------
FROM nginx:alpine

RUN rm -rf /usr/share/nginx/html/*

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
