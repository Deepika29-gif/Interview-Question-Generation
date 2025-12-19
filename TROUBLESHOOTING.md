# Troubleshooting "Cannot GET /" Error

## Issue
You're seeing "Cannot GET /" error when accessing the backend server.

## Solution

### Step 1: Stop All Running Node Processes

Open PowerShell and run:

```powershell
# Find and stop processes on port 5000
Get-Process -Name node -ErrorAction SilentlyContinue | Where-Object { $_.Id -in (Get-NetTCPConnection -LocalPort 5000 -ErrorAction SilentlyContinue).OwningProcess } | Stop-Process -Force
```

Or manually:
1. Open Task Manager (Ctrl+Shift+Esc)
2. Find all "Node.js" processes
3. End all of them

### Step 2: Navigate to Server Directory

```powershell
cd C:\Users\DELL\interview-question-generator\server
```

### Step 3: Start the Server

```powershell
node server.js
```

You should see: `Server running on http://localhost:5000`

### Step 4: Test the Server

Open a new browser tab and go to:
- `http://localhost:5000/` - Should show API information in JSON format

### Alternative: Use the Restart Script

In PowerShell, from the server directory:

```powershell
.\restart-server.ps1
```

## Important Notes

- **DO NOT access `http://localhost:5000` in your browser** - that's the backend API
- **Access the frontend at `http://localhost:3000`** - that's your React app
- The backend server must be running for the frontend to work
- If you see "Cannot GET /" error, it means an old server instance is running that doesn't have the root route

## Verify Everything is Working

1. Backend is running: `http://localhost:5000/` returns JSON
2. Frontend is running: `http://localhost:3000` shows the UI
3. Both are running at the same time
