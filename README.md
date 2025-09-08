# Insurance Coverage Project

A full-stack application for validating medical study coverage against insurance provider lists using AI/LLM technology. The system helps medical professionals determine if specific medical studies are covered by insurance and provides detailed reasoning for coverage decisions.

## 🏗️ Project Structure

```
insurance_coverage/
├── backend/                 # Node.js/Express API server
│   ├── src/
│   │   ├── ic.ts           # Command-line script for testing
│   │   ├── index.ts        # Main server entry point
│   │   ├── insurance-coverage.ts  # Core coverage logic
│   │   ├── config.ts       # Environment configuration
│   │   ├── enums/          # Type definitions
│   │   └── schemas/        # Zod validation schemas
│   ├── package.json
│   └── Dockerfile
├── frontend/               # HTML/CSS/JS client
│   ├── index.html
│   ├── main.js
│   └── style.css
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- **Node.js**: Version 18.0.0 or higher
- **npm**: Version 8.0.0 or higher
- **OpenAI API Key** (for production) or **Ollama** (for local development)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd insurance_coverage
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp backend/env.example backend/.env
   # Edit backend/.env with your configuration
   ```

4. **Start the backend server**
   ```bash
   npm run dev
   ```

5. **Open the frontend**
   - Open `frontend/index.html` in your browser
   - Or serve it with a local server

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the `backend/` directory with the following variables:

```env
# OpenAI Configuration (for production)
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_MODEL=gpt-4o-mini

# Ollama Configuration (for local development)
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=mistral
```

### Model Selection

The system supports two AI models:
- **OpenAI**: Production-ready, requires API key
- **Ollama**: Local development, free to use

## 📖 Usage

### Web Interface

1. Open `frontend/index.html` in your browser
2. Enter a medical study description (e.g., "urotac", "resonancia de cabeza")
3. Click "Check" to get coverage information
4. View the coverage result and reasoning

### API Endpoints

- `GET /health` - Health check
- `GET /ping` - Simple ping endpoint
- `GET /homologate-study/:study` - Get coverage for a medical study

### Command Line Tool

Use the `ic.ts` script for command-line testing:

```bash
cd backend
npm run ic
```

This will test the coverage validation with a predefined study.

## 🛠️ Development

### Backend Development

```bash
cd backend
npm run dev      # Start development server
npm run build    # Build TypeScript
npm start        # Start production server
```

### Frontend Development

The frontend is a simple HTML/CSS/JS application that can be opened directly in a browser or served with any static file server.

## 🐳 Docker Support

The backend includes a Dockerfile for containerized deployment:

```bash
cd backend
docker build -t insurance-coverage-backend .
docker run -p 3000:3000 insurance-coverage-backend
```

## 📋 Features

- **AI-Powered Coverage Validation**: Uses LLM to determine medical study coverage
- **Multiple Model Support**: OpenAI and Ollama integration
- **Structured Output**: Zod schema validation for consistent responses
- **Web Interface**: Simple HTML frontend for easy testing
- **REST API**: Programmatic access to coverage validation
- **Command Line Tool**: Testing and development utilities

## 🔍 Coverage Types

The system currently validates coverage for:
- **Tomografías (CT Scans)**: Various body parts and types
- **Resonancias Magnéticas (MRI)**: Different anatomical regions
- **Other Medical Studies**: As defined in the coverage list

## 📚 Documentation

- [Backend Documentation](backend/README.md) - Detailed backend setup and API documentation
- [Frontend Documentation](frontend/README.md) - Frontend usage and customization guide
- [IC Script Guide](backend/IC_SCRIPT_GUIDE.md) - Command-line testing tool documentation
- [Environment Configuration](backend/env.example) - Environment variables template

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Support

For questions or issues, please check the individual component documentation or create an issue in the repository.
