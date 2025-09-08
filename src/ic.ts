import { config } from './config';
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { ChatOllama } from "@langchain/ollama";
import { z } from "zod";
import { ChatOpenAI } from '@langchain/openai';
import { Model } from './enums/model';
import { LLMInsuranceCoverageResult, LLMInsuranceCoverageSchema } from './schemas/llm-insurance-coverage';


/**
 * LLM class to handle interactions with language models for insurance coverage validation.
 * It supports both OpenAI and Ollama models.
 */
class LLM {
    private readonly model: ChatOpenAI | ChatOllama;

    constructor(defaultModel: Model = Model.OpenAI) {
        switch (defaultModel) {
            case Model.OpenAI:
                this.model = new ChatOpenAI({
                    model: config.openai.model,
                    openAIApiKey: config.openai.apiKey
                });
                break;
            case Model.Ollama:
                this.model = new ChatOllama({
                    baseUrl: config.ollama.baseUrl,
                    model: config.ollama.model
                });
                break;
            default:
                this.model = new ChatOpenAI({
                    model: config.openai.model,
                    openAIApiKey: config.openai.apiKey
                });
        }
    }

    public async queryMessagesWithStructuredOutput(
        prompt: ChatPromptTemplate,
        schema: z.ZodSchema<LLMInsuranceCoverageResult>,
        params: Record<string, string>
    ): Promise<LLMInsuranceCoverageResult> {
        const structuredLlm = this.model.withStructuredOutput(schema, {
            name: "insurance_coverage"
        });
        const chain = prompt.pipe(structuredLlm);

        return await chain.invoke(params);
    }
}

const llm = new LLM();

async function homologateStudies() {
    const prompt = ChatPromptTemplate.fromMessages([
        ['system', `Eres un experto determinando coberturas de servicios médicos. Solo presentarás coberturas válidas según una lista correspondiente a la aseguradora que representas. Si la solicitud de servicio, no se encuentra en la lista, retornarás cadena vacía en coverage y el isValid sera false. Por el momento, solo son válidas las coberturas de resonancias y tomografías. Debes velar por que la parte del cuerpo sea válida. También debes tomar en cuenta homólogos, por ejemplo: cabeza, craneo y cerebro usualmente se refieren a la misma parte del cuerpo, también: cervical y cuello, puede que se refieran a la misma parte del cuerpo. Sin embargo, debes de ser cuidadoso con escenarios donde algunas descripciones pueden ser similares pero no iguales como por ejemplo: columna lumbar y columna lumbosacra. Si se utilizan palabras obsenas o accesorios de ropa, retornarás una cadena de caracteres vacía para la cobertura. Si el servicio no es válido, retornarás una cadena de caracteres vacía para la cobertura e isValid como false. Las tomografías o resonancias que requieran contraste, no se contemplarán como válidas, ya que el contraste es un procedimiento adicional. Siempre debes retornar el razonamiento detrás del valor. También debes tomar en cuenta que la cobertura debe ser exactamente como en la lista que se te pasará, fijate bien en las mayúsculas y minúsculas, también cada vez que veas OCT-3 (AO) se refiere a 'Tomografía de Coherencia Óptica' que sí tiene cobertura. Debes contemplar casos igual o parecidos a IRM, RMN, RM, MRI que se refieren a Resonancia Magnetica, y los casos igual o parecidos a TAC, TC se refieren a tomografia y en base a eso retornar el correcto de la lista.`],
        ['user', `Esto es una lista de coberturas de mi aseguradora: Densitometria Osea, Estudio Campo Visual Central O Periferico Computarizado, Campimetria, Espirometria con aparato computarizado, Doppler Arterial, Doppler De Carotida, Doppler venoso de extremidades inferiores, DOPPLER RENAL, DOPPLER DE TESTICULO, Timpanometria, Audiometria, TOMOGRAFIA DE ABDOMEN, TOMOGRAFIA DE CRANEO, TOMOGRAFIA DE PELVIS, TOMOGRAFIA AXIAL COMPUTARIZADA DE TORAX AP, TOMOGRAFIA SENOS PARANASALES, TOMOGRAFIA DE CUELLO, TOMOGRAFIA DE COLUMNA, TOMOGRAFIA DE COLUMNA LUMBAR, TOMOGRAFIA DE COLUMNA CERVICAL, TOMOGRAFIA DE COLUMNA DORSAL, TOMOGRAFIA ABDOMEN Y PELVIS, TOMOGRAFIA DE EXTREMIDADES INFERIORES, TOMOGRAFIA DE RODILLA, TOMOGRAFIA AXIAL DE MIEMBROS SUPERIORES Y ARTICULACIONES, TOMOGRAFIA DE HOMBRO, TOMOGRAFIA COLUMNA VERTEBRAL, TOMOGRAFIA AXIAL COMPUTARIZADA DE ARTICULACION TEMPORO MANDIBULAR BILATERAL, TOMOGRAFIA AXIAL COMPUTADA EN RECONSTRUCCION TRIDIMENSIONAL +, TOMOGRAFIA DE MUSCULOESQUELETICO, TOMOGRAFIA COMBINACIONES DE COLUMNA, TOMOGRAFIA DE COHERENCIA OPTICA, TOMOGRAFIA DE ARTICULACION, TOMOGRAFIA DE LARINGE, TOMOGRAFIA OSEA, TOMOGRAFIA BIOPSIA TORAX, TOMOGRAFIA MAXILO FACIAL, TOMOGRAFIA OIDOS MASTOIDE, RESONANCIA CABEZA (CEREBRAL) IRM, RESONANCIA MAGNETICA NUCLEAR, RESONANCIA MAGNETICA COLUMNA LUMBAR, RESONANCIA COLUMNA LUMBAR (IRM), RESONANCIA MAGNETICA UNA RODILLA (IRM), RESONANCIA DE COLUMNA CERVICAL (IRM), RESONANCIA COLUMNA CERVICAL, RESONANCIA MAGNETICA DE UN HOMBRO, RESONANCIA MAGNETICA DE PELVIS, RESONANCIA ABDOMEN (IRM), RESONANCIA NUCLEAR MAGNETICA DE MAMA +, RESONANCIA DE ARTICULACIONES MIEMBRO INF, RESONANCIA NUCLEAR MAGNETICA DE COLUMNA TORACICA SIMPLE +, RESONANCIA MAGNETICA DE AMBAS RODILLAS, RESONANCIA DE CADERA, RESONANCIA DE ARTICULACIONES MIEMBRO SUP, RESONANCIA NUCLEAR MAGNETICA DE TORAX, RESONANCIA NUCLEAR MAGNETICA DE AMBAS MAMA, RESONANCIA MAGNETICA DE AMBOS HOMBROS. Te estaré pasando descripciones de servicios que generan los médicos y quiero que me retornes la cobertura exacta según esta lista y nada más.`],
        ['user', '{input}']
      ])
    
    const result: LLMInsuranceCoverageResult = await llm.queryMessagesWithStructuredOutput(
        prompt, 
        LLMInsuranceCoverageSchema,
        {input: 'urotac'}
    );

    console.log(result);
}

homologateStudies()
