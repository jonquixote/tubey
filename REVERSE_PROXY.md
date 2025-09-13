# Reverse Proxy Implementation

This document describes how to implement a reverse proxy for secure deployment of Tubey.

## Why Use a Reverse Proxy?

Never expose application ports directly to the internet. A reverse proxy provides:

1. **Security**: Adds an extra layer of protection
2. **SSL/TLS Termination**: Handles HTTPS encryption
3. **Load Balancing**: Can distribute traffic across multiple instances
4. **Caching**: Can cache responses for better performance
5. **Domain Routing**: Routes traffic based on domain names

## Options for Reverse Proxy

### Traefik

Pros:
- Automatic SSL certificate management with Let's Encrypt
- Dynamic configuration
- Good Docker integration
- Modern and actively maintained

Cons:
- More complex configuration
- Overkill for simple setups

### Nginx Proxy Manager

Pros:
- User-friendly web interface
- Easy SSL certificate management
- Simple setup
- Good for beginners

Cons:
- Less flexible than raw Nginx
- Additional container to manage

### Nginx

Pros:
- Industry standard
- Highly configurable
- Excellent performance
- Extensive documentation

Cons:
- Steeper learning curve
- Manual SSL certificate management

## Recommended Solution: Nginx Proxy Manager

For Tubey, we recommend Nginx Proxy Manager because:

1. It provides a user-friendly interface for managing domains and SSL certificates
2. It's simple to set up and configure
3. It handles Let's Encrypt certificates automatically
4. It's perfect for self-hosted applications

## Implementation in docker-compose.yml

Update the docker-compose.yml to include the reverse proxy:

```yaml
version: '3.8'

services:
  n8n:
    # Use the official n8n Docker image
    image: n8nio/n8n
    container_name: tubey_n8n
    restart: unless-stopped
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
    networks:
      - internal

  tubey-ui:
    build: ./tubey-ui
    container_name: tubey_ui
    restart: unless-stopped
    volumes:
      - ./database:/app/database
    environment:
      - N8N_WEBHOOK_URL=http://n8n:5678/webhook/add-playlist
    depends_on:
      - n8n
    networks:
      - internal

  nginx-proxy-manager:
    image: 'jc21/nginx-proxy-manager:latest'
    container_name: tubey_proxy
    restart: unless-stopped
    ports:
      # These are the ports for the proxy manager interface
      - '80:80'      # HTTP
      - '443:443'    # HTTPS
      - '81:81'      # Admin Web UI
    volumes:
      - ./proxy/data:/data
      - ./proxy/letsencrypt:/etc/letsencrypt
    networks:
      - internal
      - external

networks:
  internal:
    internal: true
  external:
    internal: false
```

## Configuration Steps

1. After starting the services, access the Nginx Proxy Manager admin interface at `http://your-server-ip:81`
2. Default login credentials:
   - Email: admin@example.com
   - Password: changeme
3. Change the default password immediately
4. Create proxy hosts for:
   - Tubey UI: tubey.yourdomain.com -> tubey_ui:3000
   - n8n: n8n.yourdomain.com -> n8n:5678
5. Request SSL certificates for both domains

## Security Considerations

1. **Internal Network**: The n8n and tubey-ui services are on an internal network and not directly accessible from outside
2. **Admin Interface**: Change the default credentials for Nginx Proxy Manager immediately
3. **Firewall**: Configure your server's firewall to only allow traffic on ports 80, 443, and 81
4. **Regular Updates**: Keep all containers updated with security patches

## Let's Encrypt SSL Certificates

Nginx Proxy Manager can automatically obtain and renew SSL certificates from Let's Encrypt:

1. Ensure your domain names point to your server's IP address
2. Configure DNS records for tubey.yourdomain.com and n8n.yourdomain.com
3. Request certificates through the Nginx Proxy Manager interface
4. Certificates will be automatically renewed before expiration

This setup provides a secure, production-ready deployment of Tubey with proper SSL encryption and domain routing.