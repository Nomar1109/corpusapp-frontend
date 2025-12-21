# Base Node (Debian-based)
FROM node:20-slim

# Set work directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all frontend code
COPY . .

# Build frontend
#RUN npm run build

# Expose port 3000
EXPOSE 3000

# Run in development mode
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
