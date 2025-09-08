# Insurance Coverage Project

A full-stack application for validating medical study coverage against insurance provider lists using AI/LLM technology. The system helps medical professionals determine if specific medical studies are covered by insurance and provides detailed reasoning for coverage decisions.

## 🏗️ Project Structure

```
insurance_coverage/
├── src/                    # Node.js/Express API server source
│   ├── ic.ts              # Command-line script for testing
│   ├── index.ts           # Main server entry point
│   ├── insurance-coverage.ts  # Core coverage logic
│   ├── config.ts          # Environment configuration
│   ├── enums/             # Type definitions
│   └── schemas/           # Zod validation schemas
├── frontend/              # HTML/CSS/JS client
│   ├── index.html
│   ├── main.js
│   └── style.css
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── Dockerfile             # Container configuration
├── env.example            # Environment variables template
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

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   # Edit .env with your configuration
   ```

4. **Start the server**
   ```bash
   npm run dev
   ```

5. **Open the application**
   - Open `http://localhost:3000` in your browser
   - The frontend will be automatically served by the backend

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory with the following variables:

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

1. Open `http://localhost:3000` in your browser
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
npm run ic
```

This will test the coverage validation with a predefined study.

## 🛠️ Development

### Development

```bash
npm run dev      # Start development server with hot reload
npm run build    # Build TypeScript
npm start        # Start production server
npm run ic       # Run command-line testing script
```

### Frontend Development

The frontend is automatically served by the Express server and can be accessed at `http://localhost:3000`.

## 🐳 Docker Support

The project includes a Dockerfile for containerized deployment:

```bash
docker build -t insurance-coverage .
docker run -p 3000:3000 insurance-coverage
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
- [Environment Configuration](env.example) - Environment variables template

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
