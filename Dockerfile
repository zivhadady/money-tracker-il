FROM node:26-bookworm-slim

LABEL org.opencontainers.image.title="Money Tracker IL" \
      org.opencontainers.image.description="Local-first personal finance tracker for Israeli banks, credit cards, and provident funds" \
      org.opencontainers.image.source="https://github.com/zivhadady/money-tracker-il"

# Install system dependencies required for Chromium & Puppeteer in headless Linux
RUN apt-get update && apt-get install -y --no-install-recommends \
    chromium \
    fonts-liberation \
    fonts-freefont-ttf \
    ca-certificates \
    dumb-init \
    && rm -rf /var/lib/apt/lists/*

# Configure environment variables
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true \
    PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium \
    NODE_ENV=production \
    PORT=3000

WORKDIR /app

# Install deterministic production dependencies first for Docker layer caching
COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts && npm cache clean --force

# Copy application files
COPY . .

# Ensure data directory exists and has permissions
RUN mkdir -p /app/data

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:' + (process.env.PORT || 3000) + '/api/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"]

# Use dumb-init to reap zombie processes from headless Chrome
ENTRYPOINT ["/usr/bin/dumb-init", "--"]

CMD ["node", "src/server.js"]
