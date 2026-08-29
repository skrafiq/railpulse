FROM node:20-alpine AS base

WORKDIR /app

FROM base AS builder
WORKDIR /app

COPY package.json turbo.json package-lock.json* ./
COPY packages/ packages/
COPY apps/web/ apps/web/

RUN npm install
RUN npm --workspace=apps/web run build

FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

COPY --from=builder /app/package.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/packages ./packages
COPY --from=builder /app/apps/web/.next ./apps/web/.next
COPY --from=builder /app/apps/web/public ./apps/web/public
COPY --from=builder /app/apps/web/package.json ./apps/web/package.json

EXPOSE 3000

CMD ["npm", "--workspace=apps/web", "run", "start"]
