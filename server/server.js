const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');
const fs = require('fs-extra');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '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'
});

// Storage file path
const STORAGE_FILE = path.join(__dirname, 'questionSets.json');

// Ensure storage file exists
async function ensureStorageFile() {
  try {
    await fs.ensureFile(STORAGE_FILE);
    const data = await fs.readFile(STORAGE_FILE, 'utf8');
    if (!data.trim()) {
      await fs.writeJson(STORAGE_FILE, []);
    }
  } catch (error) {
    console.error('Error ensuring storage file:', error);
  }
}

// Initialize storage on startup
ensureStorageFile();

// Root route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Interview Question Generator API',
    version: '1.0.0',
    endpoints: {
      generate: 'POST /api/generate-questions',
      getAllSets: 'GET /api/question-sets',
      getSet: 'GET /api/question-sets/:id',
      deleteSet: 'DELETE /api/question-sets/:id',
      exportCSV: 'GET /api/question-sets/:id/export/csv'
    }
  });
});

// Generate questions using OpenAI
app.post('/api/generate-questions', async (req, res) => {
  try {
    const { role, difficulty } = req.body;

    if (!role || !difficulty) {
      return res.status(400).json({ error: 'Role and difficulty are required' });
    }

    // Create prompt for OpenAI
    const prompt = `Generate 10 interview questions for a ${difficulty} level ${role} position. 
Each question should be:
1. Relevant to the role and difficulty level
2. Well-structured and clear
3. Practical and appropriate for an interview setting

For each question, also provide:
- A short model answer (2-3 sentences)
- A skill tag (e.g., "Problem Solving", "Technical Skills", "Communication", etc.)

Format the response as a JSON array with the following structure:
[
  {
    "question": "Question text here",
    "modelAnswer": "Short model answer here",
    "skillTag": "Tag name here"
  },
  ...
]

Return ONLY the JSON array, no additional text or markdown formatting.`;

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are an expert interview question generator. You generate professional, relevant interview questions with model answers and skill tags. Always respond with valid JSON only.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 2000
    });

    const responseText = completion.choices[0].message.content.trim();
    
    // Clean the response - remove markdown code blocks if present
    let cleanedResponse = responseText;
    if (cleanedResponse.startsWith('```json')) {
      cleanedResponse = cleanedResponse.replace(/```json\n?/, '').replace(/```\n?$/, '');
    } else if (cleanedResponse.startsWith('```')) {
      cleanedResponse = cleanedResponse.replace(/```\n?/, '').replace(/```\n?$/, '');
    }

    // Parse JSON response
    const questions = JSON.parse(cleanedResponse);

    // Create question set
    const questionSet = {
      id: Date.now().toString(),
      role,
      difficulty,
      questions,
      timestamp: new Date().toISOString()
    };

    // Save to storage
    const allSets = await fs.readJson(STORAGE_FILE);
    allSets.push(questionSet);
    await fs.writeJson(STORAGE_FILE, allSets, { spaces: 2 });

    res.json(questionSet);
  } catch (error) {
    console.error('Error generating questions:', error);
    res.status(500).json({ error: 'Failed to generate questions', details: error.message });
  }
});

// Get all saved question sets
app.get('/api/question-sets', async (req, res) => {
  try {
    const questionSets = await fs.readJson(STORAGE_FILE);
    // Return in reverse order (newest first)
    res.json(questionSets.reverse());
  } catch (error) {
    console.error('Error reading question sets:', error);
    res.status(500).json({ error: 'Failed to read question sets' });
  }
});

// Get a specific question set by ID
app.get('/api/question-sets/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const questionSets = await fs.readJson(STORAGE_FILE);
    const questionSet = questionSets.find(set => set.id === id);
    
    if (!questionSet) {
      return res.status(404).json({ error: 'Question set not found' });
    }
    
    res.json(questionSet);
  } catch (error) {
    console.error('Error reading question set:', error);
    res.status(500).json({ error: 'Failed to read question set' });
  }
});

// Delete a question set
app.delete('/api/question-sets/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const questionSets = await fs.readJson(STORAGE_FILE);
    const filteredSets = questionSets.filter(set => set.id !== id);
    await fs.writeJson(STORAGE_FILE, filteredSets, { spaces: 2 });
    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting question set:', error);
    res.status(500).json({ error: 'Failed to delete question set' });
  }
});

// Export question set as CSV
app.get('/api/question-sets/:id/export/csv', async (req, res) => {
  try {
    const { id } = req.params;
    const questionSets = await fs.readJson(STORAGE_FILE);
    const questionSet = questionSets.find(set => set.id === id);
    
    if (!questionSet) {
      return res.status(404).json({ error: 'Question set not found' });
    }

    // Generate CSV
    let csv = `Role,Difficulty,Question Number,Question,Model Answer,Skill Tag\n`;
    questionSet.questions.forEach((q, index) => {
      const row = [
        questionSet.role,
        questionSet.difficulty,
        index + 1,
        `"${q.question.replace(/"/g, '""')}"`,
        `"${(q.modelAnswer || '').replace(/"/g, '""')}"`,
        `"${(q.skillTag || '').replace(/"/g, '""')}"`
      ].join(',');
      csv += row + '\n';
    });

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="interview-questions-${questionSet.role}-${questionSet.difficulty}.csv"`);
    res.send(csv);
  } catch (error) {
    console.error('Error exporting CSV:', error);
    res.status(500).json({ error: 'Failed to export CSV' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});