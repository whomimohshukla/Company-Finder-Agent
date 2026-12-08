# 🚀 Company Finder Agent

An AI-powered agent that analyzes your resume and finds relevant startups hiring for your skills. It searches for US/UK-based companies with fewer than 50 employees.

## 📋 Prerequisites

- Node.js 18+ installed
- Gemini API key from [Google AI Studio](https://ai.google.dev/)
- Steel API key from [Steel.dev](https://steel.dev/)

## ⚡ Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure your API keys:**
   
   Edit `.env` file and add your actual API keys:
   ```env
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   STEEL_API_KEY=your_actual_steel_api_key_here
   PORT=3000
   ```

3. **Add your resume:**
   
   Place your resume PDF in the project directory as `mimoh_shukla.pdf` (or update the filename in the code)

4. **Start the server:**
   ```bash
   npm start
   ```
   
   You should see: `Server running on http://localhost:3000`

## 🎯 Usage

### Option 1: Use default resume (mimoh_shukla.pdf)
```bash
curl -X POST http://localhost:3000/api/agent/find-companies \
  -H "Content-Type: application/json"
```

### Option 2: Use custom resume path
```bash
curl -X POST http://localhost:3000/api/agent/find-companies \
  -H "Content-Type: application/json" \
  -d '{"resumePath": "/absolute/path/to/your/resume.pdf"}'
```

### Response Example
```json
{
  "resumeUsed": "/home/user/project/mimoh_shukla.pdf",
  "totalCompanies": 15,
  "companies": [
    {
      "name": "TechStartup Inc",
      "website": "https://techstartup.com",
      "location": "San Francisco, US",
      "employeeRange": "20-50",
      "hiring": true,
      "snippet": "Looking for senior developers with React expertise"
    }
  ]
}
```

## 🔄 How It Works

1. **Resume Parsing** - Extracts skills, experience, role, and preferences from your PDF
2. **Query Generation** - Creates 3 targeted Google searches using AI
3. **Web Scraping** - Uses Steel browser automation to search DuckDuckGo
4. **Company Extraction** - AI analyzes results and extracts company details
5. **Deduplication** - Removes duplicate companies and returns clean list

## 📁 Project Structure

```
company-finder-agent/
├── server.js              # Express server entry point
├── agent.js               # Main AI agent logic
├── routes/
│   └── agent.js           # API endpoint handlers
├── services/
│   ├── gemini.js          # Google Gemini AI integration
│   ├── resume.js          # PDF parsing with pdf-parse
│   └── steel.js           # Steel browser automation
├── mimoh_shukla.pdf       # Your resume (place here)
├── .env                   # API keys (DO NOT commit!)
├── .env.example           # Example environment variables
└── package.json           # Dependencies
```

## 🌐 API Endpoints

### Health Check
```
GET /health
```
Returns: `OK`

### Find Companies
```
POST /api/agent/find-companies
```

**Request Body** (optional):
```json
{
  "resumePath": "/path/to/custom/resume.pdf"
}
```

**Response**:
```json
{
  "resumeUsed": "string",
  "totalCompanies": number,
  "companies": [
    {
      "name": "string",
      "website": "string",
      "location": "string",
      "employeeRange": "string",
      "hiring": boolean,
      "snippet": "string"
    }
  ]
}
```

## 🛠️ Technologies Used

- **Express.js** - Web server framework
- **Google Gemini AI** - Resume parsing & company extraction
- **Steel** - Browser automation for web scraping
- **Playwright** - Browser control
- **pdf-parse** - PDF text extraction
- **Zod** - Schema validation

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Google Gemini API key | Yes |
| `STEEL_API_KEY` | Steel browser automation key | Yes |
| `PORT` | Server port (default: 3000) | No |

### Resume File

By default, the agent looks for `mimoh_shukla.pdf` in the project root. To use a different file:

1. **Rename your PDF** to `mimoh_shukla.pdf`, or
2. **Pass custom path** in the API request body

## 🐛 Troubleshooting

**"Cannot find module '@google/generative-ai'"**
```bash
npm install
```

**"GEMINI_API_KEY is not defined"**
- Check your `.env` file exists
- Ensure API keys are set correctly
- Restart the server after updating `.env`

**"Resume file not found"**
- Ensure `mimoh_shukla.pdf` exists in project root
- Check file permissions
- Try providing absolute path in request

**"Steel session failed"**
- Verify STEEL_API_KEY is correct
- Check Steel account has credits
- Review Steel API docs: https://docs.steel.dev

## 📝 Notes

- The agent searches for companies with **<50 employees** in **US/UK only**
- Search results are from DuckDuckGo (privacy-friendly)
- Processing a resume typically takes 30-60 seconds
- Results may vary based on AI interpretation

## 🤝 Contributing

Feel free to submit issues or pull requests!

## 📄 License

MIT
