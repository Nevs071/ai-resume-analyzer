FROM node:22-alpine
WORKDIR /app

# Install deps first for better layer caching
COPY package*.json ./
# If you have package-lock.json: npm ci is best (fast & reproducible)
RUN npm ci --omit=dev || npm install --omit=dev

# Copy the rest of the app
COPY . .

# Your app listens on 8001 (per server.js)
EXPOSE 8001

CMD ["node","server.js"]
