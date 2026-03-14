# Use official Node.js image
FROM node:20

# Create working directory inside container
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy project files
COPY . .

# Run the application
CMD ["node", "index.js"]