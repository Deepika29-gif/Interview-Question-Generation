# Interview Question Generator & Manager

A web application that uses AI (OpenAI GPT) to generate interview questions based on role and difficulty level. Users can save question sets and export them as PDF or CSV.

## Features

✅ **AI-Powered Question Generation**
- Generate 10 interview questions using OpenAI GPT-3.5-turbo
- Questions tailored to specific roles (e.g., Software Developer, QA Engineer)
- Difficulty levels: Junior, Mid, Senior
- Includes model answers and skill tags for each question

✅ **Question Set Management**
- Save generated question sets
- View all saved question sets
- View detailed question sets with answers and tags
- Delete question sets

✅ **Export Functionality**
- Export question sets as PDF
- Export question sets as CSV

## Tech Stack

### Backend
- Node.js + Express
- OpenAI API (GPT-3.5-turbo)
- JSON file-based storage

### Frontend
- React + TypeScript
- jsPDF for PDF export
- Modern CSS for styling

## Project Structure

```
interview-question-generator/
├── server/                 # Backend API server
│   ├── server.js          # Express server with OpenAI integration
│   ├── package.json
│   └── questionSets.json  # Storage file (created automatically)
├── client/                # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── api.ts        # API client functions
│   │   └── types.ts      # TypeScript types
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)
- OpenAI API key (already configured in the code)

### Installation

1. **Install Backend Dependencies**
   ```bash
   cd server
   npm install
   ```

2. **Install Frontend Dependencies**
   ```bash
   cd client
   npm install
   ```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd server
   npm start
   ```
   The server will run on `http://localhost:5000`

2. **Start the Frontend Development Server**
   ```bash
   cd client
   npm start
   ```
   The React app will open in your browser at `http://localhost:3000`

### Development Mode

For auto-reload during development, use:
- Backend: `npm run dev` (requires nodemon)
- Frontend: `npm start` (already configured with hot-reload)

## Usage

1. **Generate Questions**
   - Navigate to "Generate Questions" tab
   - Enter a role name (e.g., "Software Developer")
   - Select difficulty level (Junior/Mid/Senior)
   - Click "Generate Questions"
   - Wait for AI to generate 10 questions

2. **View Saved Question Sets**
   - Navigate to "My Question Sets" tab
   - View all saved question sets in a grid
   - Click "View" to see detailed questions with answers and tags

3. **Export Question Sets**
   - Open a question set
   - Click "Export PDF" or "Export CSV"
   - File will download automatically

4. **Delete Question Sets**
   - Click "Delete" button on a question set card or detail view
   - Confirm deletion

## API Endpoints

- `POST /api/generate-questions` - Generate questions (body: `{ role, difficulty }`)
- `GET /api/question-sets` - Get all question sets
- `GET /api/question-sets/:id` - Get a specific question set
- `DELETE /api/question-sets/:id` - Delete a question set
- `GET /api/question-sets/:id/export/csv` - Export as CSV

## Implementation Details

### AI Integration
- Uses OpenAI GPT-3.5-turbo model
- Custom prompt engineering to generate structured JSON responses
- Includes system message to ensure valid JSON output
- Handles markdown code block cleanup

### Storage
- JSON file-based storage (`questionSets.json`)
- Persistent across server restarts
- Simple and effective for this use case

### Export Formats
- **PDF**: Generated client-side using jsPDF library
- **CSV**: Generated server-side and streamed to client

## Design Decisions

1. **Separate Frontend/Backend**: Better separation of concerns, allows for future scaling
2. **JSON File Storage**: Simple, sufficient for this use case, no database overhead
3. **Client-side PDF Generation**: Reduces server load, faster for users
4. **Server-side CSV Export**: Ensures proper encoding and formatting
5. **TypeScript**: Better type safety and developer experience
6. **React Functional Components**: Modern, clean, maintainable code

## Time Spent

Total development time: ~4 hours
- Project setup: 30 min
- Backend API development: 1 hour
- Frontend development: 2 hours
- Styling and polish: 30 min

## Future Improvements (Given More Time)

- [ ] Search/filter functionality for question sets
- [ ] User authentication and user-specific question sets
- [ ] Edit/update question sets
- [ ] Question rating/feedback system
- [ ] More export formats (JSON, DOCX)
- [ ] Question templates/presets
- [ ] Better error handling and user feedback
- [ ] Unit tests
- [ ] Database migration (MongoDB/PostgreSQL)
- [ ] Docker containerization
- [ ] Enhanced prompt engineering for better question quality

## Notes

- The OpenAI API key is hardcoded in the server code for this demo. In production, use environment variables.
- The application uses GPT-3.5-turbo for cost-effectiveness while maintaining good quality.
- JSON storage is sufficient for this demo but would need database migration for production scale.