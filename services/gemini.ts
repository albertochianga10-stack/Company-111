
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getBusinessAdvice(salesCount: number, revenue: number, topProduct: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Com base nos seguintes dados da Applemar Company em Angola:
        - Total de vendas: ${salesCount}
        - Receita total: ${revenue} AOA
        - Produto mais vendido: ${topProduct}
        
        Forneça 3 conselhos estratégicos curtos e práticos para melhorar o negócio no mercado angolano. Responda em Português.`
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Não foi possível gerar insights no momento. Verifique sua conexão ou API Key.";
  }
}
