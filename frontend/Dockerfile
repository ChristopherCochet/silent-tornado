# Base image
FROM node:18-bullseye

# Set working directory
WORKDIR /app

# Copy package.json and yarn.lock
COPY package.json yarn.lock .

# Install dependencies
RUN yarn install

# Copy the rest of the application
COPY . .

# Expose port 3000 for development
EXPOSE 3000

# Start the application
CMD ["yarn", "dev"]
