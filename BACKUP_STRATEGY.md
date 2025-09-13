# Backup Strategy

This document describes the backup strategy for Tubey to ensure data persistence and disaster recovery.

## What Needs to be Backed Up

1. **n8n Data**: Contains workflows, credentials, and execution history
   - Location: `./n8n/data`
   - Size: Typically small (MBs)

2. **Downloaded Videos**: The actual media files
   - Location: `./downloads`
   - Size: Can be very large (GBs to TBs)

3. **Database**: Playlist configuration data
   - Location: `./database`
   - Size: Small (KBs to MBs)

4. **Configuration Files**: Docker Compose, environment files
   - Location: Root directory
   - Size: Very small (KBs)

## Backup Approaches

### Manual Backup

For manual backups, simply copy the necessary directories:

```bash
# Create a backup directory
mkdir -p ~/tubey-backups/$(date +%Y-%m-%d)

# Backup n8n data
cp -r ./n8n/data ~/tubey-backups/$(date +%Y-%m-%d)/n8n-data

# Backup database
cp -r ./database ~/tubey-backups/$(date +%Y-%m-%d)/database

# Backup configuration
cp docker-compose.yml .env.example ~/tubey-backups/$(date +%Y-%m-%d)/config/

# For videos, you might want to use rsync for incremental backups
rsync -av --progress ./downloads/ ~/tubey-backups/$(date +%Y-%m-%d)/videos/
```

### Automated Backup Script

Create a backup script `backup.sh`:

```bash
#!/bin/bash

# Backup script for Tubey
BACKUP_DIR="/path/to/backups"
DATE=$(date +%Y-%m-%d)
BACKUP_NAME="tubey-backup-$DATE"
TUBEY_DIR="/path/to/tubey"

# Create backup directory
mkdir -p "$BACKUP_DIR/$BACKUP_NAME"

# Backup n8n data
echo "Backing up n8n data..."
cp -r "$TUBEY_DIR/n8n/data" "$BACKUP_DIR/$BACKUP_NAME/n8n-data"

# Backup database
echo "Backing up database..."
cp -r "$TUBEY_DIR/database" "$BACKUP_DIR/$BACKUP_NAME/database"

# Backup configuration
echo "Backing up configuration..."
mkdir -p "$BACKUP_DIR/$BACKUP_NAME/config"
cp "$TUBEY_DIR/docker-compose.yml" "$TUBEY_DIR/.env.example" "$BACKUP_DIR/$BACKUP_NAME/config/"

# Backup videos (incremental)
echo "Backing up videos..."
rsync -av --progress "$TUBEY_DIR/downloads/" "$BACKUP_DIR/$BACKUP_NAME/videos/"

# Compress the backup (excluding videos which are already compressed)
echo "Compressing backup..."
tar -czf "$BACKUP_DIR/$BACKUP_NAME.tar.gz" \
    --exclude="$BACKUP_NAME/videos" \
    "$BACKUP_DIR/$BACKUP_NAME"

# Remove uncompressed directory
rm -rf "$BACKUP_DIR/$BACKUP_NAME"

echo "Backup completed: $BACKUP_DIR/$BACKUP_NAME.tar.gz"
```

### Scheduled Backups with Cron

Set up automated backups using cron:

```bash
# Edit crontab
crontab -e

# Add line to run backup daily at 2 AM
0 2 * * * /path/to/tubey/backup.sh
```

## Restore Process

### Restoring n8n Data

1. Stop the services:
   ```bash
   docker compose down
   ```

2. Replace the n8n data directory:
   ```bash
   rm -rf ./n8n/data
   cp -r /path/to/backup/n8n-data ./n8n/data
   ```

3. Start the services:
   ```bash
   docker compose up -d
   ```

### Restoring Database

1. Stop the services:
   ```bash
   docker compose down
   ```

2. Replace the database directory:
   ```bash
   rm -rf ./database
   cp -r /path/to/backup/database ./database
   ```

3. Start the services:
   ```bash
   docker compose up -d
   ```

### Restoring Videos

Restore videos using rsync:
```bash
rsync -av --progress /path/to/backup/videos/ ./downloads/
```

## Cloud Backup Solutions

### AWS S3

Use AWS CLI to sync backups to S3:
```bash
aws s3 sync /path/to/backups s3://your-tubey-backup-bucket
```

### Google Cloud Storage

Use gsutil to sync backups:
```bash
gsutil -m rsync -r /path/to/backups gs://your-tubey-backup-bucket
```

### Dropbox

Use rclone to sync with Dropbox:
```bash
rclone sync /path/to/backups dropbox:tubey-backups
```

## Best Practices

1. **Regular Backups**: Schedule automated backups based on your needs
2. **Test Restores**: Periodically test your backup restore process
3. **Multiple Copies**: Keep multiple copies in different locations
4. **Encryption**: Consider encrypting backups containing sensitive data
5. **Retention Policy**: Implement a retention policy to manage backup storage
6. **Monitoring**: Monitor backup jobs and alert on failures

## Backup Frequency Recommendations

- **n8n Data**: Daily
- **Database**: Daily
- **Configuration**: Weekly (or after any changes)
- **Videos**: Weekly or monthly (due to size) with incremental backups

This backup strategy ensures that you can recover from various failure scenarios while being mindful of storage requirements and bandwidth usage.