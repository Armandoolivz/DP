import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getAuraResponse(prompt: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [...history, { role: 'user', parts: [{ text: prompt }] }],
      config: {
        systemInstruction: "Eres Aura, una IA avanzada integrada en un vehículo de turismo futurista. Eres amable, servicial y conoces todo sobre el entorno. Tus respuestas deben ser breves y elegantes, adecuadas para una interfaz holográfica.",
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini:", error);
    return "Lo siento, mi conexión con el núcleo central ha sido interrumpida temporalmente.";
  }
}

export async function scanEnvironment(base64Image: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          { text: "Analiza esta vista desde el vehículo. Identifica puntos de interés, especies de árboles, animales o edificios históricos visibles. Devuelve una lista breve de 3 elementos con una descripción de una oración para cada uno." },
          { inlineData: { mimeType: "image/jpeg", data: base64Image } }
        ]
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error scanning environment:", error);
    return "No se pudo identificar el entorno en este momento.";
  }
}
