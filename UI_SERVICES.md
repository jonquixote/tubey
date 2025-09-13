# UI/API Services Implementation

This document describes how to implement the UI/API services in the docker-compose.yml file.

## Directory Structure

First, we need to create the directory structure for our UI:

```
/tubey
  /tubey-ui
    /src
      /routes
      /lib
      /components
    Dockerfile
    package.json
    svelte.config.js
    vite.config.js
```

## Dockerfile for Tubey UI

Create a Dockerfile in the `/tubey-ui` directory:

```dockerfile
# Use Node.js 18 as the base image
FROM node:18-alpine

# Set the working directory
WORKDIR /app

# Copy package files
COPY package.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Build the application
RUN npm run build

# Expose the port the app runs on
EXPOSE 3000

# Start the application
CMD ["node", "build/index.js"]
```

## Updated docker-compose.yml

Update the docker-compose.yml to include the new UI service:

```yaml
version: '3.8'

services:
  n8n:
    # Use the official n8n Docker image
    image: n8nio/n8n
    container_name: tubey_n8n
    restart: unless-stopped
    ports:
      # Map host port 5678 to the container's port
      - "5678:5678"
    environment:
      # Set your local timezone to ensure cron jobs run at the correct time
      - GENERIC_TIMEZONE=America/Los_Angeles
      # Automatically prune old execution data to save space
      - EXECUTIONS_DATA_PRUNE=true
      - EXECUTIONS_DATA_MAX_AGE=30 # Keep execution data for 30 days
    volumes:
      # Persists n8n data (workflows, credentials, etc.) on the host machine
      - ./n8n/data:/home/node/.n8n
      # Mounts the host's download folder into the container at /downloads
      - ./downloads:/downloads
    # This command runs on container startup. It installs yt-dlp inside the n8n
    # container so it's available to the 'Execute Command' node.
    # Note: For a more permanent solution, a custom Dockerfile would be ideal,
    # but this method is simpler to start.
    command: /bin/sh -c "apk add --no-cache python3 py3-pip && pip install yt-dlp && n8n start"

  tubey-ui:
    build: ./tubey-ui  # You will need a Dockerfile for your web app
    container_name: tubey_ui
    restart: unless-stopped
    ports:
      - "8080:3000"  # Expose the UI on port 8080
    volumes:
      - ./database:/app/database  # Persist the playlist database
    environment:
      - N8N_WEBHOOK_URL=http://n8n:5678/webhook/add-playlist
    depends_on:
      - n8n
```

## Database Volume

We also need to create a directory for the database:

```
/tubey
  /database
```

This directory will be mounted as a volume to persist the playlist data.

## Environment Variables

The UI will need to communicate with the n8n service through webhooks. The `N8N_WEBHOOK_URL` environment variable points to the internal Docker network URL for the n8n service.

## Implementation Steps

1. Create the `/tubey-ui` directory structure
2. Create the Dockerfile in `/tubey-ui`
3. Update the docker-compose.yml file as shown above
4. Create the `/database` directory for persistent storage
5. Implement the SvelteKit application in the `/tubey-ui` directory

This setup will allow the UI to be accessible at http://localhost:8080 and will persist playlist data in the database volume.