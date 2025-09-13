# Tubey n8n Workflow Documentation

This document describes the n8n workflow that powers Tubey's core functionality.

## Workflow Structure

The main workflow consists of the following nodes:

1. **Cron Trigger Node**
   - Triggers the workflow at regular intervals (every 30 minutes by default)
   - Allows for automatic monitoring of playlists

2. **HTTP Request Node (Fetch RSS Feed)**
   - Fetches the public RSS feed for a YouTube playlist
   - URL: `https://www.youtube.com/feeds/videos.xml?playlist_id={{$env["YOUTUBE_PLAYLIST_ID"]}}`

3. **Split In Batches Node**
   - Processes videos one by one for better error handling
   - Batch Size: 1

4. **IF Node (Check if Already Downloaded)**
   - Prevents re-downloading videos
   - Checks for existing .info.json files with the video ID

5. **Execute Command Node (Download Video)**
   - Uses yt-dlp to download videos with metadata
   - Command:
     ```
     yt-dlp \
       -o "/downloads/%(playlist_title)s/%(upload_date>%Y-%m-%d)s - %(title)s [%(id)s].%(ext)s" \
       --write-info-json \
       --write-thumbnail \
       --no-warnings \
       "{{$json["link"]}}"
     ```

## Setup Instructions

1. After starting the Docker containers, access n8n at http://localhost:5678
2. Create a new workflow
3. Add the nodes as described above
4. Set your YouTube playlist ID in the environment variables
5. Activate the workflow

## Environment Variables

- `YOUTUBE_PLAYLIST_ID`: The ID of the YouTube playlist to monitor

## File Structure

Downloaded videos are organized as follows:
```
/downloads
  /{playlist_title}
    /{upload_date} - {video_title} [{video_id}].mp4
    /{upload_date} - {video_title} [{video_id}].info.json
    /{upload_date} - {video_title} [{video_id}].jpg
```