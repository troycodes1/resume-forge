FROM node:20-slim

WORKDIR /app

# Install dependencies first (better layer caching)
COPY package.json package-lock.json* ./
RUN npm ci || npm install

# Build TypeScript
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

ENV NODE_ENV=production

# Cloud Run sets PORT (commonly 8080)
EXPOSE 8080

CMD ["node", "dist/index.js"]

