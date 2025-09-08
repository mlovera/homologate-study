function getEnvVariable(name: string, defaultValue: string = ""): string {
    const value = process.env[name];
    return value ?? defaultValue;
}

export const config = {
    ollama: {
        baseUrl: getEnvVariable('OLLAMA_BASE_URL'),
        model: getEnvVariable('OLLAMA_MODEL', 'mistral')
    },
    openai: {
        model: getEnvVariable('OPENAI_MODEL', 'gpt-4o-mini'),
        apiKey: getEnvVariable('OPENAI_API_KEY')
    }
}
