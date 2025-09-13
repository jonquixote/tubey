# Tubey

Tubey is a self-hosted system that automatically downloads new videos from YouTube playlists to your server with all relevant metadata.

## What is Tubey?

Tubey monitors specified YouTube playlists and automatically downloads any new videos added to those playlists. It organizes the downloads with metadata and thumbnails, making it perfect for archiving content or creating a personal media library.

## Architecture

Tubey uses several components working together:
- **n8n**: Automation engine that monitors playlists and downloads videos
- **Tubey UI**: Web interface for managing playlists (under development)
- **Nginx Proxy Manager**: Reverse proxy for secure access and SSL termination
- **yt-dlp**: Tool for downloading videos and metadata

## Prerequisites

- Docker
- Docker Compose (v2.x or later)
- A domain name (for production deployment)

## Getting Started

1. Clone this repository:
   ```bash
   git clone https://github.com/jonquixote/tubey.git
   ```

2. Navigate to the project directory:
   ```bash
   cd tubey
   ```

3. Copy the example environment file and customize it:
   ```bash
   cp .env.example .env
   ```
   Edit the `.env` file to set your YouTube playlist ID and other configuration options.

4. Start the services:
   ```bash
   # For Docker Compose v2.x
   docker compose up -d
   
   # OR for older Docker Compose versions
   docker-compose up -d
   ```

5. Access the services:
   - Nginx Proxy Manager: http://localhost:81 (Admin interface)
   - n8n interface: http://localhost:5678 (Direct access, not recommended for production)
   - Tubey UI: http://localhost:8080 (When implemented)

## Production Deployment

For production deployment, you should:

1. Configure domain names for your services
2. Set up SSL certificates through Nginx Proxy Manager
3. Configure the proxy hosts to route traffic to your services
4. Secure the admin interfaces with strong passwords

See [Reverse Proxy Implementation](REVERSE_PROXY.md) for detailed instructions.

## How It Works

Tubey uses n8n as its automation engine. The system:
1. Monitors YouTube playlists using their RSS feeds
2. Checks for new videos at regular intervals
3. Downloads new videos with metadata and thumbnails
4. Organizes files in a structured directory format
5. Prevents duplicate downloads

## Configuration

- `YOUTUBE_PLAYLIST_ID`: The ID of the YouTube playlist to monitor
- `GENERIC_TIMEZONE`: Your local timezone for scheduling
- Other n8n configuration options can be found in the docker-compose.yml file

## Directory Structure

- `./n8n/data`: Persistent storage for n8n workflows and data
- `./downloads`: Destination folder for downloaded videos and metadata

## License

MIT