#!/bin/bash

# Backup script for Tubey
# This script creates a backup of all important Tubey data

set -e  # Exit on any error

# Configuration
TUBEY_DIR="/Users/johnny/Code/tubey"  # Adjust this path to your Tubey installation
BACKUP_DIR="$TUBEY_DIR/backups"
DATE=$(date +%Y-%m-%d-%H%M%S)
BACKUP_NAME="tubey-backup-$DATE"

# Create backup directory
mkdir -p "$BACKUP_DIR/$BACKUP_NAME"

echo "Starting Tubey backup..."

# Backup n8n data
echo "Backing up n8n data..."
if [ -d "$TUBEY_DIR/n8n/data" ]; then
    cp -r "$TUBEY_DIR/n8n/data" "$BACKUP_DIR/$BACKUP_NAME/n8n-data"
    echo "✓ n8n data backed up"
else
    echo "⚠ n8n data directory not found"
fi

# Backup database
echo "Backing up database..."
if [ -d "$TUBEY_DIR/database" ]; then
    cp -r "$TUBEY_DIR/database" "$BACKUP_DIR/$BACKUP_NAME/database"
    echo "✓ Database backed up"
else
    echo "⚠ Database directory not found"
fi

# Backup configuration files
echo "Backing up configuration..."
mkdir -p "$BACKUP_DIR/$BACKUP_NAME/config"
if [ -f "$TUBEY_DIR/docker-compose.yml" ]; then
    cp "$TUBEY_DIR/docker-compose.yml" "$BACKUP_DIR/$BACKUP_NAME/config/"
    echo "✓ docker-compose.yml backed up"
fi

if [ -f "$TUBEY_DIR/.env.example" ]; then
    cp "$TUBEY_DIR/.env.example" "$BACKUP_DIR/$BACKUP_NAME/config/"
    echo "✓ .env.example backed up"
fi

# Compress the backup (excluding videos which should be backed up separately due to size)
echo "Compressing backup..."
tar -czf "$BACKUP_DIR/$BACKUP_NAME.tar.gz" -C "$BACKUP_DIR" "$BACKUP_NAME" 2>/dev/null

# Remove uncompressed directory
rm -rf "$BACKUP_DIR/$BACKUP_NAME"

echo "Backup completed: $BACKUP_DIR/$BACKUP_NAME.tar.gz"

# Optional: Remove backups older than 30 days
echo "Cleaning up old backups (older than 30 days)..."
find "$BACKUP_DIR" -name "tubey-backup-*.tar.gz" -mtime +30 -delete 2>/dev/null

echo "Backup process finished!"