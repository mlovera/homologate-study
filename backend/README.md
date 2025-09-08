# Backend - Insurance Coverage API

Node.js/Express backend service that provides AI-powered medical study coverage validation using LangChain and OpenAI/Ollama models.

## 🏗️ Architecture

The backend is built with:
- **Express.js**: Web framework
- **TypeScript**: Type-safe development
- **LangChain**: AI/LLM integration
- **Zod**: Schema validation
- **CORS**: Cross-origin resource sharing

## 📁 Project Structure

```
backend/
├── src/
│   ├── index.ts                    # Main server entry point
│   ├── ic.ts                      # Command-line testing script
│   ├── insurance-coverage.ts      # Core coverage validation logic
│   ├── config.ts                  # Environment configuration
│   ├── enums/
│   │   ├── index.ts              # Export barrel
│   │   └── model.ts              # Model type definitions
│   └── schemas/
│       ├── index.ts              # Export barrel
│       └── llm-insurance-coverage.ts  # Zod schemas
├── package.json
├── tsconfig.json
└── Dockerfile
```

## 🚀 Quick Start

### Prerequisites

- **Node.js**: Version 18.0.0 or higher
- **npm**: Version 8.0.0 or higher

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

The server will start on `http://localhost:3000`

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the backend directory:

```env
# OpenAI Configuration (Production)
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_MODEL=gpt-4o-mini

# Ollama Configuration (Local Development)
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=mistral
```

### Model Configuration

The system supports two AI models:

#### OpenAI (Production)
- Requires API key
- More accurate and reliable
- Pay-per-use pricing
- Models: `gpt-4o-mini`, `gpt-4`, `gpt-3.5-turbo`

#### Ollama (Local Development)
- Free to use
- Runs locally
- Requires Ollama installation
- Models: `mistral`, `llama2`, `codellama`, etc.

## 📡 API Endpoints

### Health Check
```http
GET /health
```
Returns server status.

**Response:**
```json
{
  "status": "ok"
}
```

### Ping
```http
GET /ping
```
Simple ping endpoint.

**Response:**
```
pong
```

### Coverage Validation
```http
GET /homologate-study/:study
```
Validates medical study coverage.

**Parameters:**
- `study` (string): Medical study description (URL encoded)

**Response:**
```json
{
  "coverage": "TOMOGRAFIA DE ABDOMEN",
  "reasoning": "The study 'urotac' refers to a CT scan of the urinary tract, which corresponds to abdominal tomography coverage."
}
```

**Error Response:**
```json
{
  "error": "Coverage not found",
  "result": {
    "coverage": "",
    "reasoning": "The requested study is not covered by the insurance provider."
  }
}
```

## 🛠️ Development

### Available Scripts

```bash
npm run dev      # Start development server with hot reload
npm run build    # Compile TypeScript to JavaScript
npm start        # Start production server
npm run ic       # Run command-line testing script
```

### Development Server

The development server uses `ts-node` for direct TypeScript execution:

```bash
npm run dev
```

### Building for Production

```bash
npm run build
npm start
```

## 🧪 Testing with Command Line Tool

The `ic.ts` script provides a command-line interface for testing coverage validation:

```bash
npm run ic
```

This script:
1. Initializes the LLM with your configured model
2. Tests coverage validation with a predefined study ("urotac")
3. Displays the result with coverage and reasoning

### Customizing the Test

To test with different studies, modify the `ic.ts` file:

```typescript
// Change this line in ic.ts
{input: 'your_study_description_here'}
```

## 🔍 Core Components

### LLM Class (`ic.ts`)

The `LLM` class handles AI model interactions:

```typescript
class LLM {
    constructor(defaultModel: Model = Model.OpenAI)
    async queryMessagesWithStructuredOutput(prompt, schema, params)
}
```

### Coverage Validation (`insurance-coverage.ts`)

The main coverage validation logic:

```typescript
export async function getHomologatedStudy(study: string)
```

### Configuration (`config.ts`)

Environment variable management:

```typescript
export const config = {
    ollama: { baseUrl, model },
    openai: { model, apiKey }
}
```

## 📋 Coverage List

The system validates against a comprehensive list of covered medical studies including:

- **Tomografías**: Various body parts (abdomen, cráneo, pelvis, etc.)
- **Resonancias Magnéticas**: Different anatomical regions
- **Other Studies**: Densitometría, Doppler studies, etc.

## 🐳 Docker Support

### Building the Image

```bash
docker build -t insurance-coverage-backend .
```

### Running the Container

```bash
docker run -p 3000:3000 insurance-coverage-backend
```

### Docker Compose (Optional)

Create a `docker-compose.yml` for easier management:

```yaml
version: '3.8'
services:
  backend:
    build: .
    ports:
      - "3000:3000"
    environment:
      - OPENAI_API_KEY=${OPENAI_API_KEY}
      - OPENAI_MODEL=${OPENAI_MODEL}
```

## 🔧 Troubleshooting

### Common Issues

1. **Environment Variables Not Loaded**
   - Ensure `.env` file exists in backend directory
   - Check variable names match exactly

2. **OpenAI API Errors**
   - Verify API key is valid
   - Check API quota and billing

3. **Ollama Connection Issues**
   - Ensure Ollama is running locally
   - Check base URL configuration

4. **TypeScript Compilation Errors**
   - Run `npm run build` to see detailed errors
   - Check TypeScript version compatibility

### Debug Mode

Enable debug logging by setting:

```env
NODE_ENV=development
```

## 📚 Dependencies

### Production Dependencies
- `express`: Web framework
- `cors`: Cross-origin resource sharing
- `dotenv`: Environment variable loading
- `@langchain/core`: Core LangChain functionality
- `@langchain/openai`: OpenAI integration
- `@langchain/ollama`: Ollama integration
- `zod`: Schema validation

### Development Dependencies
- `typescript`: TypeScript compiler
- `ts-node`: TypeScript execution
- `@types/*`: TypeScript type definitions

## 🤝 Contributing

1. Follow TypeScript best practices
2. Add proper error handling
3. Include JSDoc comments for public APIs
4. Test with both OpenAI and Ollama models
5. Update documentation for new features

## 📄 License

This project is licensed under the ISC License.
