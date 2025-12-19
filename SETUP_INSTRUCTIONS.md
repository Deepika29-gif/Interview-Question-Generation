# Quick Setup Instructions

## To Fix "Cannot GET /" Error

The backend server now has a root route handler. If you're still seeing the error, follow these steps:

### 1. Start the Backend Server

Open a terminal/command prompt and run:

```bash
cd C:\Users\DELL\interview-question-generator\server
npm start
```

You should see: `Server running on http://localhost:5000`

### 2. Start the Frontend Server

Open a **NEW** terminal/command prompt and run:

```bash
cd C:\Users\DELL\interview-question-generator\client
npm start
```

This will automatically open your browser to `http://localhost:3000`

### Important Notes:

- **Access the frontend at**: `http://localhost:3000` (not localhost:5000)
- **Backend API is at**: `http://localhost:5000` 
- Both servers must be running simultaneously
- The frontend will automatically connect to the backend API

### If Backend Server is Already Running:

1. Stop it (Ctrl+C in the terminal where it's running)
2. Restart it with `npm start` in the server directory

### Testing the Backend:

You can test if the backend is working by visiting:
- `http://localhost:5000/` - Should show API information
- `http://localhost:5000/api/question-sets` - Should return an empty array `[]` if no question sets exist yet