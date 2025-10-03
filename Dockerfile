# Use official Node.js LTS image
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy TypeScript source
COPY index.ts ./

# Copy tsconfig for proper TypeScript compilation
COPY tsconfig.json ./

# Run TypeScript file with ts-node
CMD ["npx", "ts-node", "index.ts"]
