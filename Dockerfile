# Used by Google Cloud Run.
# Stage 1: install everything and build the React app into dist/
FROM node:22-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build && npm prune --omit=dev

# Stage 2: small image with just the server, its packages, and the built site
FROM node:22-slim
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY package.json ./
COPY server ./server
# Cloud Run sends traffic to the port in $PORT (8080 by default)
EXPOSE 8080
CMD ["node", "--disable-warning=ExperimentalWarning", "server/index.js"]