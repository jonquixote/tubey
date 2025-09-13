# Configuration Abstraction

This document describes how to abstract the configuration in Tubey to support multiple playlists.

## Current Limitation

The initial implementation only supports a single, hardcoded playlist ID. To make Tubey more flexible, we need to implement configuration abstraction.

## Solution: Code Node for Multiple Playlists

Instead of hardcoding a playlist ID, we can use a Code node at the start of the workflow to manage multiple playlists:

```javascript
// This code block allows you to manage multiple playlists from one place.
const playlists = [
  { name: "Tech Reviews", id: "PL..." },
  { name: "Music Discoveries", id: "PL..." }
];

return playlists.map(p => ({
  json: {
    playlistName: p.name,
    playlistId: p.id,
    rssUrl: `https://www.youtube.com/feeds/videos.xml?playlist_id=${p.id}`
  }
}));
```

## Implementation Steps

1. Replace the hardcoded HTTP Request node with a Code node
2. Add the JavaScript code above to the Code node
3. Update the HTTP Request node to use the dynamic RSS URL:
   - URL: `{{$json["rssUrl"]}}`
4. The rest of the workflow will now run once for each playlist defined in the Code node

## Benefits

1. **Scalability**: Easy to add or remove playlists by updating the array
2. **Maintainability**: All playlist configuration is in one place
3. **Flexibility**: Different playlists can be managed with the same workflow

## Environment Variable Approach

Alternatively, you can use environment variables to manage playlists:

1. Define a comma-separated list of playlist IDs in an environment variable:
   ```
   PLAYLIST_IDS=PL1...,PL2...,PL3...
   ```

2. Use a Code node to parse this:
   ```javascript
   const playlistIds = process.env.PLAYLIST_IDS.split(',');
   
   return playlistIds.map(id => ({
     json: {
       playlistId: id,
       rssUrl: `https://www.youtube.com/feeds/videos.xml?playlist_id=${id}`
     }
   }));
   ```

This approach makes it easier to update playlists without modifying the workflow itself.