# IC Script Guide - Command Line Testing Tool

The `ic.ts` script is a command-line testing tool for the Insurance Coverage validation system. It provides a quick way to test the AI model's coverage validation without using the web interface or API.

## 🚀 Quick Start

### Basic Usage

```bash
cd backend
npm run ic
```

This will run the script with the default test case ("urotac").

### What It Does

1. **Initializes the LLM**: Sets up the AI model (OpenAI or Ollama)
2. **Loads Configuration**: Reads environment variables from `.env`
3. **Tests Coverage**: Validates a predefined medical study
4. **Displays Results**: Shows coverage and reasoning

## 🔧 Configuration

### Environment Setup

Before running the script, ensure your `.env` file is configured:

```bash
# Copy the example file
cp env.example .env

# Edit with your configuration
nano .env
```

### Required Environment Variables

```env
# For OpenAI (Production)
OPENAI_API_KEY=your_api_key_here
OPENAI_MODEL=gpt-4o-mini

# For Ollama (Local Development)
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=mistral
```

## 📝 Customizing the Test

### Changing the Test Study

Edit `src/ic.ts` and modify line 64:

```typescript
// Current test case
{input: 'urotac'}

// Change to your test case
{input: 'resonancia de cabeza'}
{input: 'tomografia de rodilla'}
{input: 'rmn de columna lumbar'}
```

### Testing Multiple Studies

To test multiple studies, modify the script:

```typescript
async function testMultipleStudies() {
    const studies = [
        'urotac',
        'resonancia de cabeza',
        'tomografia de rodilla',
        'rmn de columna lumbar'
    ];

    for (const study of studies) {
        console.log(`\nTesting: ${study}`);
        console.log('='.repeat(50));
        
        const result = await llm.queryMessagesWithStructuredOutput(
            prompt, 
            LLMInsuranceCoverageSchema,
            {input: study}
        );
        
        console.log(result);
    }
}

// Replace the single call with:
testMultipleStudies();
```

## 🛠️ Advanced Usage

### Switching Models

The script uses the default model from the `LLM` class. To switch models:

```typescript
// In ic.ts, change line 52:
const llm = new LLM(Model.Ollama);  // Use Ollama
const llm = new LLM(Model.OpenAI);  // Use OpenAI
const llm = new LLM();              // Use default (OpenAI)
```

### Adding Custom Prompts

Modify the prompt in `ic.ts` for different testing scenarios:

```typescript
const prompt = ChatPromptTemplate.fromMessages([
    ['system', 'Your custom system prompt here...'],
    ['user', 'Your custom user prompt here...'],
    ['user', '{input}']
]);
```

### Adding Logging

Add detailed logging for debugging:

```typescript
async function homologateStudies() {
    console.log('Starting coverage validation...');
    console.log('Model:', config.openai.model || config.ollama.model);
    
    const result = await llm.queryMessagesWithStructuredOutput(
        prompt, 
        LLMInsuranceCoverageSchema,
        {input: 'urotac'}
    );
    
    console.log('Raw result:', JSON.stringify(result, null, 2));
    console.log('Coverage:', result.coverage);
    console.log('Valid:', result.isValid);
    console.log('Reasoning:', result.reasoning);
}
```

## 📊 Understanding the Output

### Output Format

The script returns a structured object:

```typescript
{
    coverage: string,      // The matched coverage from the list
    reasoning: string,     // AI's reasoning for the decision
    isValid: boolean       // Whether the coverage is valid
}
```

### Example Output

```json
{
    "coverage": "TOMOGRAFIA DE ABDOMEN",
    "reasoning": "The study 'urotac' refers to a CT scan of the urinary tract, which corresponds to abdominal tomography coverage in the insurance list.",
    "isValid": true
}
```

### Common Output Scenarios

1. **Valid Coverage Found**:
   ```json
   {
     "coverage": "RESONANCIA CABEZA (CEREBRAL) IRM",
     "reasoning": "The study matches the coverage list...",
     "isValid": true
   }
   ```

2. **No Coverage Found**:
   ```json
   {
     "coverage": "",
     "reasoning": "The requested study is not covered...",
     "isValid": false
   }
   ```

3. **Invalid Study (Contrast)**:
   ```json
   {
     "coverage": "",
     "reasoning": "Studies requiring contrast are not covered...",
     "isValid": false
   }
   ```

## 🔍 Troubleshooting

### Common Issues

1. **Environment Variables Not Loaded**
   ```bash
   # Check if .env file exists
   ls -la .env
   
   # Verify file contents
   cat .env
   ```

2. **OpenAI API Errors**
   ```bash
   # Check API key format
   echo $OPENAI_API_KEY | head -c 10
   # Should start with 'sk-'
   ```

3. **Ollama Connection Issues**
   ```bash
   # Check if Ollama is running
   curl http://localhost:11434/api/tags
   
   # Start Ollama if needed
   ollama serve
   ```

4. **TypeScript Compilation Errors**
   ```bash
   # Check TypeScript version
   npx tsc --version
   
   # Compile manually to see errors
   npx tsc src/ic.ts
   ```

### Debug Mode

Enable debug logging by modifying the script:

```typescript
// Add at the top of ic.ts
process.env.DEBUG = 'true';

// Add debug logging
if (process.env.DEBUG) {
    console.log('Debug: Model configuration:', config);
    console.log('Debug: Input study:', 'urotac');
}
```

## 🧪 Testing Scenarios

### Valid Studies to Test

```typescript
const validStudies = [
    'urotac',                    // Should match TOMOGRAFIA DE ABDOMEN
    'resonancia de cabeza',      // Should match RESONANCIA CABEZA (CEREBRAL) IRM
    'tomografia de rodilla',     // Should match TOMOGRAFIA DE RODILLA
    'rmn de columna lumbar',     // Should match RESONANCIA MAGNETICA COLUMNA LUMBAR
    'tac de torax',              // Should match TOMOGRAFIA AXIAL COMPUTARIZADA DE TORAX AP
    'resonancia de hombro'       // Should match RESONANCIA MAGNETICA DE UN HOMBRO
];
```

### Invalid Studies to Test

```typescript
const invalidStudies = [
    'tomografia con contraste',  // Should be invalid (contrast)
    'resonancia con gadolinio',  // Should be invalid (contrast)
    'estudio de sangre',         // Should be invalid (not covered)
    'radiografia simple',        // Should be invalid (not covered)
    'palabra obscena',           // Should be invalid (obscene)
    'camisa azul'                // Should be invalid (clothing)
];
```

## 📈 Performance Testing

### Measuring Response Times

```typescript
async function testPerformance() {
    const startTime = Date.now();
    
    const result = await llm.queryMessagesWithStructuredOutput(
        prompt, 
        LLMInsuranceCoverageSchema,
        {input: 'urotac'}
    );
    
    const endTime = Date.now();
    const duration = endTime - startTime;
    
    console.log(`Response time: ${duration}ms`);
    console.log('Result:', result);
}
```

### Batch Testing

```typescript
async function batchTest() {
    const studies = ['urotac', 'resonancia de cabeza', 'tomografia de rodilla'];
    const results = [];
    
    for (const study of studies) {
        const start = Date.now();
        const result = await llm.queryMessagesWithStructuredOutput(
            prompt, 
            LLMInsuranceCoverageSchema,
            {input: study}
        );
        const duration = Date.now() - start;
        
        results.push({
            study,
            result,
            duration
        });
    }
    
    console.table(results);
}
```

## 🔧 Script Customization

### Creating a Custom Test Script

Create `src/custom-test.ts`:

```typescript
import { config } from './config';
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { ChatOllama } from "@langchain/ollama";
import { ChatOpenAI } from '@langchain/openai';
import { Model } from './enums/model';
import { LLMInsuranceCoverageSchema } from './schemas/llm-insurance-coverage';

// Your custom test logic here
async function customTest() {
    // Implementation
}

customTest().catch(console.error);
```

Add to `package.json`:

```json
{
  "scripts": {
    "custom-test": "npx ts-node src/custom-test.ts"
  }
}
```

## 📚 Best Practices

1. **Always test with both models** (OpenAI and Ollama)
2. **Use meaningful test cases** that represent real-world scenarios
3. **Test edge cases** (empty strings, special characters, etc.)
4. **Monitor API usage** and costs
5. **Keep test data organized** and documented
6. **Use version control** for test scripts
7. **Document test results** for future reference

## 🆘 Getting Help

If you encounter issues:

1. Check the main README.md for general setup
2. Review the backend README.md for API documentation
3. Check the environment configuration
4. Verify model availability and connectivity
5. Review the console output for error messages

## 📄 License

This script is part of the Insurance Coverage project and is licensed under the ISC License.
