# -----------------------------
# Stage 1 — Builder
# -----------------------------
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# ✅ Prisma client generation (build time)
RUN npx prisma generate

# ✅ Build TypeScript
RUN npm run build


# -----------------------------
# Stage 2 — Runtime
# -----------------------------
FROM node:20-alpine

WORKDIR /app

# Copy built files
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/prisma ./prisma

# ✅ Copy entrypoint
COPY entrypoint.sh .
RUN chmod +x entrypoint.sh

EXPOSE 3001

# ✅ Run entrypoint (NOT direct node)
CMD ["sh", "entrypoint.sh"]