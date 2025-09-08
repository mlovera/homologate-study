import { z } from 'zod';

export const LLMInsuranceCoverageSchema = z.object({
    coverage: z.string().describe('Single insurance coverage from the insurance list'),
    reasoning: z.string().describe('Reasoning behind the coverage deduction. When explaining differences or similarities between studies, this is specific and thorough. This is important for scenarios where coverage is empty.'),
    isValid: z.boolean().describe('Is true if the coverage is valid, not contraste, and it is in the list of the covered studies')
});
export type LLMInsuranceCoverageResult = z.infer<typeof LLMInsuranceCoverageSchema>;
