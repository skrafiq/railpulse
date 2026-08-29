FROM node:20-alpine AS base

WORKDIR /app

# Install dependencies needed for native modules (e.g. argon2)
RUN apk add --no-cache libc6-compat python3 make g++

FROM base AS builder
WORKDIR /app

COPY package.json turbo.json package-lock.json* ./
COPY packages/ packages/
COPY apps/api/ apps/api/

RUN npm install
RUN npm --workspace=apps/api run prisma:generate
RUN npm --workspace=apps/api run build

FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=4000

COPY --from=builder /app/package.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/packages ./packages
COPY --from=builder /app/apps/api/dist ./apps/api/dist
COPY --from=builder /app/apps/api/node_modules ./apps/api/node_modules
COPY --from=builder /app/apps/api/prisma ./apps/api/prisma

EXPOSE 4000

CMD ["node", "apps/api/dist/main.js"]
