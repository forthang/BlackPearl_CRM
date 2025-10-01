FROM node:18-alpine AS build

# Create app directory
WORKDIR /app

# Copy package definition files and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of the source code and build the app
COPY . .
RUN npm run build

## Stage 2: Serve the app using nginx
FROM nginx:alpine

# Copy built files from the previous stage
# Note: Vite outputs to the 'dist' folder by default
COPY --from=build /app/dist /usr/share/nginx/html

# Expose port 3000 for the container
EXPOSE 3002

# Start nginx
CMD ["nginx", "-g", "daemon off;"]