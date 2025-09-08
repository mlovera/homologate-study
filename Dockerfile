FROM node:22-alpine AS builder
RUN apk update && apk upgrade --no-cache
WORKDIR /app
COPY package*.json ./
RUN npm install && npm update
COPY tsconfig.json ./
COPY src ./src
RUN npx tsc

FROM node:22-alpine
RUN apk update && apk upgrade --no-cache
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY package*.json ./
RUN npm install --omit=dev

ENV PORT=3000
EXPOSE 3000

CMD ["node", "dist/index.js"]
