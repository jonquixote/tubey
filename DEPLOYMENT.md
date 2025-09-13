# Tubey Deployment Guide

This document provides comprehensive instructions for deploying Tubey in a production environment.

## Prerequisites

Before deploying Tubey, ensure you have:

1. A server with Docker and Docker Compose installed
2. A domain name (or subdomain) pointing to your server
3. Firewall configured to allow ports 80, 443, and 81
4. Sufficient storage space for downloaded videos

## Installation Steps

### 1. Clone the Repository

```bash
git clone https://github.com/jonquixote/tubey.git
cd tubey
```

### 2. Configure Environment Variables

Copy the example environment file and customize it:

```bash
cp .env.example .env
```

Edit the `.env` file to set your configuration:

```bash
# YouTube Playlist ID to monitor
YOUTUBE_PLAYLIST_ID=PLxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Timezone for cron jobs
GENERIC_TIMEZONE=America/Los_Angeles
```

### 3. Start the Services

```bash
docker compose up -d
```

### 4. Configure Nginx Proxy Manager

1. Access the admin interface at `http://your-server-ip:81`
2. Log in with default credentials:
   - Email: admin@example.com
   - Password: changeme
3. Immediately change the default password
4. Create proxy hosts for your domains:
   - For Tubey UI: `tubey.yourdomain.com` → `tubey_ui:3000`
   - For n8n: `n8n.yourdomain.com` → `n8n:5678`
5. Request SSL certificates for both domains

### 5. Configure n8n Workflows

1. Access n8n at `https://n8n.yourdomain.com`
2. Create the main playlist monitoring workflow
3. Create the webhook workflow for the UI integration
4. Configure notifications (Discord, Pushover, etc.)

## Production Security Considerations

### 1. Secure the Admin Interfaces

- Change default passwords immediately
- Restrict access to admin interfaces using IP whitelisting if possible
- Use strong, unique passwords

### 2. Firewall Configuration

Configure your server's firewall to only allow:
- Port 80 (HTTP) - for Let's Encrypt challenges
- Port 443 (HTTPS) - for web traffic
- Port 81 (Nginx Proxy Manager admin) - restrict to your IP only

### 3. Regular Updates

- Regularly update Docker containers
- Keep the host system updated with security patches
- Monitor for security advisories

### 4. Backup Strategy

Implement the backup strategy as described in [BACKUP_STRATEGY.md](BACKUP_STRATEGY.md):

- Daily backups of n8n data and database
- Weekly backups of configuration files
- Regular backups of downloaded videos (size permitting)

## Monitoring and Maintenance

### 1. System Monitoring

Monitor:
- Disk space usage
- CPU and memory usage
- Docker container status
- Network connectivity

### 2. Log Management

Regularly check logs for:
- Download errors
- Notification failures
- System warnings

Access logs using:
```bash
docker compose logs -f
```

### 3. Certificate Renewal

Nginx Proxy Manager automatically renews Let's Encrypt certificates, but you should:
- Monitor certificate expiration dates
- Ensure domain DNS records remain correct
- Check for renewal failures in logs

## Troubleshooting

### Common Issues

1. **Containers won't start**
   - Check Docker daemon is running
   - Verify docker-compose.yml syntax
   - Check container logs: `docker compose logs`

2. **Can't access web interfaces**
   - Verify firewall settings
   - Check Nginx Proxy Manager configuration
   - Ensure domain DNS records are correct

3. **Downloads failing**
   - Check yt-dlp installation in n8n container
   - Verify YouTube playlist IDs
   - Check disk space availability

### Useful Commands

```bash
# View running containers
docker compose ps

# View logs
docker compose logs -f

# Stop services
docker compose down

# Restart services
docker compose restart

# Update containers
docker compose pull
docker compose up -d
```

## Scaling Considerations

For heavy usage scenarios:

1. **Separate Download Storage**: Mount large storage volumes for downloads
2. **Resource Limits**: Configure CPU and memory limits in docker-compose.yml
3. **Multiple Instances**: Run multiple n8n instances for different playlist groups
4. **External Database**: Use an external database instead of SQLite for high concurrency

This deployment guide should help you successfully deploy and maintain Tubey in a production environment.