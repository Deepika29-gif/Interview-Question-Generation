# Fix "EADDRINUSE: address already in use :::5000" Error

## Quick Fix

Run these commands in PowerShell (one at a time):

### Step 1: Stop all processes on port 5000

```powershell
$port = 5000
$connections = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue
if ($connections) {
    $pids = $connections | Select-Object -ExpandProperty OwningProcess -Unique
    $pids | ForEach-Object { Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue }
    Write-Host "Stopped processes: $($pids -join ', ')"
} else {
    Write-Host "Port $port is free"
}
```

### Step 2: Navigate to server directory

```powershell
cd C:\Users\DELL\interview-question-generator\server
```

### Step 3: Start the server

```powershell
node server.js
```

You should see: `Server running on http://localhost:5000`

## Alternative: Use the Helper Script

From the server directory, run:

```powershell
.\start-server.ps1
```

This script will automatically:
1. Find and kill any process on port 5000
2. Start the server

## If Port 5000 is Still in Use

If you continue to see the error, try:

1. **Check what's using the port:**
   ```powershell
   Get-NetTCPConnection -LocalPort 5000 | Select-Object OwningProcess, State
   ```

2. **Kill all Node processes (be careful - this stops ALL Node apps):**
   ```powershell
   Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force
   ```

3. **Then start the server again:**
   ```powershell
   cd C:\Users\DELL\interview-question-generator\server
   node server.js
   ```

## Change Port (If needed)

If you want to use a different port, edit `server.js` and change:
```javascript
const PORT = process.env.PORT || 5000;
```
to:
```javascript
const PORT = process.env.PORT || 3001; // or any other port
```

Then also update `client/src/api.ts` to use the new port.
