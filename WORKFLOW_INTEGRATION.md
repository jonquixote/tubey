# Workflow Integration

This document describes how the Tubey UI will integrate with the n8n workflows.

## Integration Overview

The integration between the UI and n8n workflows involves two main components:

1. **UI to n8n Communication**: The UI sends commands to n8n through webhooks
2. **n8n to Database Communication**: n8n reads playlist data from the database

## UI to n8n Integration

### Webhook Workflow

1. Create a new n8n workflow with a Webhook trigger
2. This webhook will be called by the UI's backend when a user adds a playlist
3. The webhook workflow will add the new playlist information to the database

### Webhook Endpoint

- URL: `http://n8n:5678/webhook/add-playlist`
- Method: POST
- Payload:
  ```json
  {
    "playlistName": "Tech Reviews",
    "playlistId": "PLxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  }
  ```

### Webhook Workflow Nodes

1. **Webhook Trigger Node**
   - Path: `/webhook/add-playlist`
   - Method: POST

2. **Function Node (Validate and Process)**
   - Validate the incoming data
   - Format the data for database storage

3. **SQLite Node (Store Playlist)**
   - Insert the new playlist into the database

## n8n to Database Integration

### Main Monitoring Workflow

1. **Cron Trigger Node**
   - Triggers at regular intervals

2. **SQLite Node (Fetch Playlists)**
   - Retrieve all playlists from the database

3. **Split In Batches Node**
   - Process each playlist individually

4. **HTTP Request Node (Fetch RSS Feed)**
   - URL: `https://www.youtube.com/feeds/videos.xml?playlist_id={{$json["playlistId"]}}`

5. **Continue with existing video processing nodes**

## Database Schema

The database will have a simple structure:

```sql
CREATE TABLE playlists (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  playlist_id TEXT NOT NULL UNIQUE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## Implementation Steps

1. Create the webhook workflow in n8n
2. Implement the database storage mechanism
3. Modify the main monitoring workflow to read from the database
4. Implement the UI functionality to call the webhook
5. Test the end-to-end integration

## Security Considerations

1. The webhook should have some form of authentication
2. Validate all incoming data
3. Limit the rate of webhook calls to prevent abuse

This integration approach abstracts away the n8n backend completely, making Tubey a true application where playlists can be managed through a web interface.