# Build stage
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# Serve stage — the app is built for the /awesome-gis/ base path
FROM nginx:1.27-alpine
COPY --from=build /app/dist /usr/share/nginx/html/awesome-gis
RUN printf 'server {\n  listen 80;\n  location = / { return 302 /awesome-gis/; }\n  location /awesome-gis/ {\n    root /usr/share/nginx/html;\n    try_files $uri $uri/ /awesome-gis/index.html;\n  }\n}\n' > /etc/nginx/conf.d/default.conf
EXPOSE 80
