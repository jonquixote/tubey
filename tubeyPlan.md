# **Project Tubey: Full Implementation Plan**

This document outlines a comprehensive, phased plan to take "Tubey" from its initial concept to a fully functional, robust, and user-friendly application for automating YouTube playlist downloads.

**Project Goal:** To create a self-hosted system where a user can specify a YouTube playlist, and any new videos added to that playlist are automatically downloaded to their server with all relevant metadata.

## **Phase 0: Foundation & Environment Setup (The Bedrock)**

**Objective:** Establish a consistent, reproducible development and deployment environment using Docker and Docker Compose. This ensures that the application runs the same way everywhere.

### **1\. Finalize Repository Structure**

Ensure your Git repository (github.com/jonquixote/tubey) has a clean and logical structure.

/tubey  
├── .github/              \# Optional: For GitHub Actions CI/CD later  
├── .env.example          \# Example environment variables for configuration  
├── docker-compose.yml    \# The heart of our service orchestration  
├── n8n/  
│   └── data/             \# Persistent storage for n8n workflows and data (add to .gitignore)  
├── downloads/            \# The destination for downloaded videos (add to .gitignore)  
└── README.md             \# Detailed setup and usage instructions

### **2\. Implement Docker Compose Orchestration**

Create the docker-compose.yml file to define and manage the application's services. Initially, this will just be n8n, our automation engine.

**docker-compose.yml:**

version: '3.7'

services:  
  n8n:  
    \# Use the official n8n Docker image  
    image: n8nio/n8n  
    container\_name: tubey\_n8n  
    restart: unless-stopped  
    ports:  
      \# Map host port 5678 to the container's port  
      \- "5678:5678"  
    environment:  
      \# Set your local timezone to ensure cron jobs run at the correct time  
      \- GENERIC\_TIMEZONE=America/Los\_Angeles   
      \# Automatically prune old execution data to save space  
      \- EXECUTIONS\_DATA\_PRUNE=true  
      \- EXECUTIONS\_DATA\_MAX\_AGE=30 \# Keep execution data for 30 days  
    volumes:  
      \# Persists n8n data (workflows, credentials, etc.) on the host machine  
      \- ./n8n/data:/home/node/.n8n  
      \# Mounts the host's download folder into the container at /downloads  
      \- ./downloads:/downloads  
    \# This command runs on container startup. It installs yt-dlp inside the n8n  
    \# container so it's available to the 'Execute Command' node.  
    \# Note: For a more permanent solution, a custom Dockerfile would be ideal,  
    \# but this method is simpler to start.  
    command: /bin/sh \-c "apk add \--no-cache python3 py3-pip && pip install yt-dlp && n8n start"

### **3\. Write Initial Documentation**

Start a high-quality README.md file. It should include:

* A clear project description.  
* A "Getting Started" section with step-by-step instructions:  
  1. git clone https://github.com/jonquixote/tubey.git  
  2. cd tubey  
  3. docker-compose up \-d  
  4. "Access the n8n interface at http://localhost:5678."

**✅ Milestone:** Anyone can clone the repo, run one command, and have a running n8n instance ready for the next phase.

## **Phase 1: The Core "Playlist to Server" Workflow**

**Objective:** Build the primary n8n workflow that monitors a YouTube playlist and downloads new videos without creating duplicates.

### **1\. Create the n8n Workflow**

Log into the n8n UI and build the following workflow.

* **Trigger: Cron Node**  
  * **Mode:** Every X Minutes  
  * **Interval:** 30 (or your desired check frequency)  
* **Node 1: HTTP Request Node (Fetch RSS Feed)**  
  * **URL:** https://www.youtube.com/feeds/videos.xml?playlist\_id={{$env\["YOUTUBE\_PLAYLIST\_ID"\]}}  
  * This reads the public RSS feed for a playlist. We will eventually replace the hardcoded ID with a more dynamic method.  
* **Node 2: Split In Batches Node**  
  * **Batch Size:** 1  
  * This node takes the list of 15 recent videos from the RSS feed and processes them one by one.  
* **Node 3: IF Node (Check if Already Downloaded)**  
  * **Objective:** Prevent re-downloading videos.  
  * **Method:** We'll check if a file with the video's ID already exists in the info.json format.  
  * **Condition:** Use a "File Exists" check on the path: /downloads/{{$json\["playlist\_title"\]}}/{{$json\["upload\_date"\]}} \- {{$json\["title"\]}} \[{{$json\["id"\]}}\].info.json. *This requires a more advanced function or an Execute Command node running a shell command to check for the file.* A simpler start is to maintain a text file list of downloaded IDs.  
* **Node 4: Execute Command Node (Download Video)**  
  * This is the core download logic.  
  * **Command:**  
    yt-dlp \\  
      \-o "/downloads/%(playlist\_title)s/%(upload\_date\>%Y-%m-%d)s \- %(title)s \[%(id)s\].%(ext)s" \\  
      \--write-info-json \\  
      \--write-thumbnail \\  
      \--no-warnings \\  
      "{{$json\["link"\]}}"

    * \-o: Defines a clean, structured output path *inside the container*.  
    * \--write-info-json: Saves all video metadata to a .json file. This is essential for archival and for our "already downloaded" check.  
    * \--write-thumbnail: Saves the video thumbnail image.  
    * {{$json\["link"\]}}: An n8n expression that dynamically inserts the video URL from the previous node.

**✅ Milestone:** The system can reliably monitor a single, hardcoded playlist ID and download new videos to the server, organizing them into subfolders.

## **Phase 2: Enhancing Robustness & User Experience**

**Objective:** Make the system more resilient, add notifications, and simplify the management of multiple playlists.

### **1\. Implement Error Handling & Notifications**

* In the n8n workflow, use the "failure" output pin on the Execute Command node.  
* Connect this failure path to a notification node (e.g., **Discord**, **Pushover**, **Telegram**).  
* Configure a separate path for successful downloads.  
* **Success Message:** ✅ Successfully downloaded: "{{$json\["title"\]}}"  
* **Failure Message:** ❌ Failed to download video. Error: {{$json\["stderr"\]}}

### **2\. Abstract Configuration**

* Instead of hardcoding a playlist ID, use a Code node at the start of the workflow.  
* **Code Node Logic:**  
  // This code block allows you to manage multiple playlists from one place.  
  const playlists \= \[  
    { name: "Tech Reviews", id: "PL..." },  
    { name: "Music Discoveries", id: "PL..." }  
  \];

  return playlists.map(p \=\> ({  
    json: {  
      playlistName: p.name,  
      playlistId: p.id,  
      rssUrl: \`https://www.youtube.com/feeds/videos.xml?playlist\_id=${p.id}\`  
    }  
  }));

* The rest of the workflow will now run once for each playlist defined in this node, making the system scalable.

**✅ Milestone:** Tubey is a robust tool that alerts the user of its status and can easily be configured to monitor multiple playlists.

## **Phase 3: Creating a Proper User Interface (The "App" Layer)**

**Objective:** Build a simple web UI to manage playlists without needing to edit the n8n workflow directly. This makes Tubey a true application.

### **1\. Technology Stack**

* **Frontend:** SvelteKit or Next.js for a modern, simple UI.  
* **Backend:** A simple API server (could be built into the frontend framework) using Node.js/Express or Python/FastAPI.  
* **Database:** A simple SQLite database or even a JSON file to store the list of monitored playlists.

### **2\. UI/API Services in docker-compose.yml**

Add the new UI/API service to your docker-compose.yml.

\# ... (n8n service)

  tubey-ui:  
    build: ./tubey-ui \# You will need a Dockerfile for your web app  
    container\_name: tubey\_ui  
    restart: unless-stopped  
    ports:  
      \- "8080:80" \# Expose the UI on port 8080  
    volumes:  
      \- ./database:/app/data \# Persist the playlist database  
    environment:  
      \- N8N\_WEBHOOK\_URL=http://n8n:5678/webhook/add-playlist

### **3\. Workflow Integration**

* **From UI to n8n:**  
  1. Create a new n8n workflow with a Webhook trigger. This webhook will be called by your UI's backend.  
  2. When a user adds a playlist URL in the UI, the backend calls this webhook.  
  3. The webhook workflow adds the new playlist information to the database/JSON file.  
* **From n8n to Database:**  
  1. Modify the core Cron workflow from Phase 1\.  
  2. Instead of the Code node, have it start with a node that reads the playlist data directly from the SQLite database/JSON file.

**✅ Milestone:** Tubey is now a user-friendly application where playlists can be managed through a web interface, completely abstracting away the n8n backend.

## **Phase 4: Deployment & Security**

**Objective:** Prepare Tubey for a secure, long-term deployment on a server.

### **1\. Implement a Reverse Proxy**

Never expose application ports directly to the internet. Use a reverse proxy.

* **Service:** Add **Traefik** or **Nginx Proxy Manager** to your docker-compose.yml.  
* **Function:**  
  * Manages public traffic.  
  * Automatically provisions and renews SSL/TLS certificates (via Let's Encrypt) for HTTPS.  
  * Routes traffic based on domain names (e.g., tubey.yourdomain.com \-\> tubey-ui, n8n.yourdomain.com \-\> n8n).  
  * Can add an extra layer of security like HTTP Basic Authentication.

### **2\. Finalize Documentation**

* Update the README.md with comprehensive instructions for the full deployment.  
* Include sections on:  
  * Configuring the reverse proxy.  
  * Setting up domain names.  
  * All required environment variables in .env.example.

### **3\. Document a Backup Strategy**

* Provide instructions or a simple script for backing up the essential data volumes:  
  * ./n8n/data (contains all workflows and credentials)  
  * ./downloads (the actual media files)  
  * The database file for the UI.

**✅ Final Milestone:** Tubey is a secure, deployable, well-documented, and resilient application that you or others can reliably self-host.