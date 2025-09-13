# Error Handling and Notifications

This document describes how to implement error handling and notifications in the Tubey n8n workflow.

## Error Handling

To make Tubey more robust, we need to implement proper error handling in the n8n workflow:

1. **Failure Path from Execute Command Node**
   - Use the "failure" output pin on the Execute Command node
   - This will catch any errors that occur during video download

2. **Error Details**
   - Capture stderr output from the Execute Command node
   - Log the specific error for debugging purposes

## Notifications

To keep users informed about the system status, we can implement notifications for both successes and failures:

1. **Success Notifications**
   - Message: ✅ Successfully downloaded: "{{video_title}}"
   - Can be sent via Discord, Pushover, Telegram, or Email

2. **Failure Notifications**
   - Message: ❌ Failed to download video. Error: {{error_message}}
   - Include the stderr output for debugging

## Implementation Steps

1. In the n8n workflow, connect the "failure" output of the Execute Command node to a notification node
2. Configure the notification node with your preferred service (Discord, Pushover, Telegram, etc.)
3. Set up separate paths for success and failure notifications
4. Customize the notification messages as shown above

## Example Notification Configuration

For Discord:
- Webhook URL: Your Discord webhook URL
- Message Template: 
  ```
  ❌ Failed to download video "{{{{$json["title"]}}}}" 
  Error: {{{{$json["stderr"]}}}}
  ```

For a success notification:
- Message Template:
  ```
  ✅ Successfully downloaded: "{{{{$json["title"]}}}}"
  ```

This approach ensures that users are always informed about the system's status and can quickly identify and resolve any issues.