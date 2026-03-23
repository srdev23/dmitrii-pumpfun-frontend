# Step 1: Build the React app
FROM node:18 AS builder

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install
COPY . .

RUN npm run build

RUN ls /app/dist
# RUN docker cp pumpfun-fr-app:/app/dist /opt
# Step 2: Serve the app with Nginx
FROM nginx:alpine AS production

WORKDIR /usr/share/nginx/html

RUN rm -rf ./*

COPY --from=builder /app/dist .
COPY ./nginx.conf /etc/nginx/conf.d/default.conf

# Start Nginx
ENTRYPOINT ["nginx", "-g", "daemon off;"]