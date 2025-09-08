import { config } from 'dotenv';
import { ChatOpenAI } from '@langchain/openai';
import { ChatPromptTemplate, HumanMessagePromptTemplate, SystemMessagePromptTemplate } from '@langchain/core/prompts';
import * as z from 'zod';

config();

const InsuranceCoverageSchema = z.object({
  coverage: z.string().describe('Single insurance coverage from the insurance list'),
  reasoning: z.string().describe('Reasoning behind the coverage deduction. When explaining differences or similarities between studies, this is specific and thorough. This is important for scenarios where coverage is empty.'),
});

const SUGGEST_PROMPT = ChatPromptTemplate.fromMessages([
  SystemMessagePromptTemplate.fromTemplate(
    "Eres un experto determinando coberturas de servicios médicos. Solo presentarás coberturas válidas según una lista correspondiente a la aseguradora que representas. Si la solicitud de servicio, no se encuentra en la lista, no retornarás nada. Por el momento, solo son válidas las coberturas de resonancias y tomografías. Debes velar por que la parte del cuerpo sea válida. También debes tomar en cuenta homólogos, por ejemplo: cabeza, craneo y cerebro usualmente se refieren a la misma parte del cuerpo, también: cervical y cuello, puede que se refieran a la misma parte del cuerpo. Sin embargo, debes de ser cuidadoso con escenarios donde algunas descripciones pueden ser similares pero no iguales como por ejemplo: columna lumbar y columna lumbosacra. Si se utilizan palabras obsenas o accesorios de ropa, retornarás una cadena de caracteres vacía para la cobertura. Si el servicio no es válido, retornarás una cadena de caracteres vacía para la cobertura. Las tomografías o resonancias que requieran contraste, no se contemplarán como válidas, ya que el contraste es un procedimiento adicional y deberás mandar cadena de caracteres vacío. Siempre debes retornar el razonamiento detrás del valor."
  ),
  HumanMessagePromptTemplate.fromTemplate('Esto es una lista de coberturas de mi aseguradora: Densitometria Osea, Estudio Campo Visual Central O Periferico Computarizado, Campimetria, Espirometria con aparato computarizado, Doppler Arterial, Doppler De Carotida, Doppler venoso de extremidades inferiores, DOPPLER RENAL, DOPPLER DE TESTICULO, Timpanometria, Audiometria, TOMOGRAFIA DE ABDOMEN, TOMOGRAFIA DE CRANEO, TOMOGRAFIA DE PELVIS, TOMOGRAFIA AXIAL COMPUTARIZADA DE TORAX AP, TOMOGRAFIA SENOS PARANASALES, TOMOGRAFIA DE CUELLO, TOMOGRAFIA DE COLUMNA, TOMOGRAFIA DE COLUMNA LUMBAR, TOMOGRAFIA DE COLUMNA CERVICAL, TOMOGRAFIA DE COLUMNA DORSAL, TOMOGRAFIA ABDOMEN Y PELVIS, TOMOGRAFIA DE EXTREMIDADES INFERIORES, TOMOGRAFIA DE RODILLA, TOMOGRAFIA AXIAL DE MIEMBROS SUPERIORES Y ARTICULACIONES, TOMOGRAFIA DE HOMBRO, TOMOGRAFIA COLUMNA VERTEBRAL, TOMOGRAFIA AXIAL COMPUTARIZADA DE ARTICULACION TEMPORO MANDIBULAR BILATERAL, TOMOGRAFIA AXIAL COMPUTADA EN RECONSTRUCCION TRIDIMENSIONAL +, TOMOGRAFIA DE MUSCULOESQUELETICO, TOMOGRAFIA COMBINACIONES DE COLUMNA, TOMOGRAFIA DE COHERENCIA OPTICA, TOMOGRAFIA DE ARTICULACION, TOMOGRAFIA DE LARINGE, TOMOGRAFIA OSEA, TOMOGRAFIA BIOPSIA TORAX, TOMOGRAFIA MAXILO FACIAL, TOMOGRAFIA OIDOS MASTOIDE, RESONANCIA CABEZA (CEREBRAL) IRM, RESONANCIA MAGNETICA NUCLEAR, RESONANCIA MAGNETICA COLUMNA LUMBAR, RESONANCIA COLUMNA LUMBAR (IRM), RESONANCIA MAGNETICA UNA RODILLA (IRM), RESONANCIA DE COLUMNA CERVICAL (IRM), RESONANCIA COLUMNA CERVICAL, RESONANCIA MAGNETICA DE UN HOMBRO, RESONANCIA MAGNETICA DE PELVIS, RESONANCIA ABDOMEN (IRM), RESONANCIA NUCLEAR MAGNETICA DE MAMA +, RESONANCIA DE ARTICULACIONES MIEMBRO INF, RESONANCIA NUCLEAR MAGNETICA DE COLUMNA TORACICA SIMPLE +, RESONANCIA MAGNETICA DE AMBAS RODILLAS, RESONANCIA DE CADERA, RESONANCIA DE ARTICULACIONES MIEMBRO SUP, RESONANCIA NUCLEAR MAGNETICA DE TORAX, RESONANCIA NUCLEAR MAGNETICA DE AMBAS MAMA, RESONANCIA MAGNETICA DE AMBOS HOMBROS. Te estaré pasando descripciones de servicios que generan los médicos y quiero que me retornes la cobertura exacta según esta lista y nada más.'),
  HumanMessagePromptTemplate.fromTemplate('{study}')
]);

const structuredLlm = new ChatOpenAI({
    model: "gpt-4o-mini",
}).withStructuredOutput(InsuranceCoverageSchema, {
    name: "insurance_coverage",
    strict: true
})

const chain = SUGGEST_PROMPT.pipe(structuredLlm);

export async function getHomologatedStudy(study: string) {
    return await chain.invoke({ study });
}
