# Stage 1: Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install all dependencies (including devDependencies for typescript/esbuild/vite compilation)
RUN npm ci

# Copy the rest of the application code
COPY . .

# Build both Vite frontend assets and esbuild Express server
RUN npm run build

# Stage 2: Runner stage
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

# Copy package files
COPY package*.json ./

# Install only production dependencies (excluding devDependencies to keep image size small)
RUN npm ci --only=production

# Copy build output from the builder stage
COPY --from=builder /app/dist ./dist

# Expose port 3000
EXPOSE 3000

# Start the application server
CMD ["npm", "run", "start"]
