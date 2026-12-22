FROM node:24-alpine

WORKDIR /app/reader

COPY reader/package*.json ./

RUN npm ci

COPY reader/ .

RUN npm run build

# Expose the port the app runs on
EXPOSE 3000

# Define the command to run the app
CMD ["npm", "start"]
