# ---------- Build stage ----------
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# Build Vite/React app
RUN npm run build

# ---------- Runtime (Nginx) ----------
FROM nginx:alpine
# Copy Nginx conf
COPY nginx/frontend.conf /etc/nginx/nginx.conf
# Copy built static assets to Nginx web root
COPY --from=build /app/dist /usr/share/nginx/html
# Non-root best practice (optional; nginx:alpine uses 101:101 in some variants)
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]