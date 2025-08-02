# Build stage
FROM node:20-alpine AS build
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY install_requirements.sh ./
RUN chmod +x install_requirements.sh && ./install_requirements.sh || true
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]