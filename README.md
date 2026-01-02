# RecruitSmart AI

An intelligent AI-powered recruitment dashboard that automates resume screening and candidate matching using advanced AI workflows.

## 🚀 Features

- **AI-Powered Resume Analysis**: Automatically extracts and analyzes candidate information from resumes
- **Smart Matching**: Matches candidates against job descriptions with percentage-based scoring
- **UAE Factor Detection**: Identifies UAE-based candidates and residency status
- **Skills Extraction**: Automatically extracts and categorizes candidate skills
- **Critical Gaps Analysis**: Identifies missing skills and experience gaps
- **Modern UI**: Beautiful, responsive interface built with React and Tailwind CSS

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite
- **Styling**: Tailwind CSS, Lucide Icons
- **AI Integration**: Dify AI Workflows API
- **File Processing**: PDF/DOCX resume upload and parsing

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Dify AI API access with workflow configured

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd RecruitSmart_AI
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure API**
   - Update the `API_KEY` in `src/CandidateDashboard.jsx` with your Dify AI API key
   - Ensure your Dify workflow is configured with the correct input/output structure

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open browser**
   - Navigate to `http://localhost:5173`

## 📖 Usage

1. **Add Job Description**: Paste the job requirements in the left panel
2. **Upload Resumes**: Click "UPLOAD FILES" and select multiple PDF/DOCX resumes
3. **View Results**: See AI-analyzed candidates with:
   - Match scores (percentage)
   - Contact information (email, phone)
   - Skills summary
   - UAE residency status
   - Verdict (Shortlist/Reject)

## 🔧 API Integration

The application integrates with Dify AI Workflows API:

- **File Upload**: `POST /v1/files/upload`
- **Workflow Execution**: `POST /v1/workflows/run`

### Expected API Response Structure
```json
{
  "data": {
    "outputs": {
      "result": [
        {
          "name": "Candidate Name",
          "email": "email@example.com",
          "phone": "+1234567890",
          "score": 75,
          "top_skills": ["Skill1", "Skill2"],
          "uae_factor": "Yes/No",
          "verdict": "Shortlist/Reject"
        }
      ]
    }
  }
}
```

## 🐛 Troubleshooting

### Common Issues

1. **Scores showing 0% and emails showing "N/A"**
   - Check console logs for API response structure
   - Ensure Dify workflow returns data in expected format
   - Verify API key is valid and has proper permissions

2. **File upload failures**
   - Check file size limits
   - Ensure supported formats (PDF, DOCX)
   - Verify API key permissions

3. **No results displayed**
   - Check browser console for errors
   - Verify job description is provided
   - Ensure API responses are successful

## 🎯 Key Components

- **CandidateDashboard.jsx**: Main component with file upload and API integration
- **App.jsx**: Root application component
- **main.jsx**: Application entry point

## 📝 Development Notes

- Built with modern React hooks (useState)
- Responsive design with Tailwind CSS
- Error handling and loading states
- Comprehensive logging for debugging
- Modular, maintainable code structure

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support and queries, please open an issue in the repository or contact the development team.
