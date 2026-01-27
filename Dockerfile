# ============================================
# Arise PWA - Production Docker Build
# Next.js 15 | Node 22 | Optimized Multi-Stage
# ============================================

FROM node:22-alpine AS base
RUN apk add --no-cache libc6-compat

# ============================================
# Dependencies Stage - Install packages
# ============================================
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Copy package files
COPY package.json package-lock.json* ./

# Install dependencies (production + dev for build)
RUN npm ci

# ============================================
# Builder Stage - Build Next.js app
# ============================================
FROM base AS builder
WORKDIR /app

# Copy dependencies from deps stage
COPY --from=deps /app/node_modules ./node_modules

# Copy source code
COPY . .

# Build-time environment variables
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production

# Build Next.js application
# Standalone output creates optimized bundle for Docker
RUN npm run build

# ============================================
# Runner Stage - Production runtime
# ============================================
FROM base AS runner
LABEL org.opencontainers.image.source https://github.com/TiagoBonoraBraga/ogaitashtar.git

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Create non-root user for security
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Copy public assets
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

# Copy standalone output (automatically optimized by Next.js)
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Switch to non-root user
USER nextjs

EXPOSE 3000

# Health check (nginx-ingress will use this)
HEALTHCHECK --interval=30s --timeout=5s --start-period=60s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/', (r) => {if (r.statusCode !== 200 && r.statusCode !== 302) throw new Error(r.statusCode)})"

# Start application
CMD ["node", "server.js"]
