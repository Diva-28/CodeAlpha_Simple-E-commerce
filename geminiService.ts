
import { GoogleGenAI } from "@google/genai";
import { Product } from "./types";
import { MOCK_PRODUCTS } from "./constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getShoppingAdvice = async (userMessage: string): Promise<string> => {
  const productsSummary = MOCK_PRODUCTS.map(p => `${p.name} ($${p.price}): ${p.description}`).join('\n');
  
  const prompt = `
    You are Zenith's Shopping Assistant. 
    Below is our product catalog:
    ${productsSummary}
    
    User Query: "${userMessage}"
    
    Rules:
    - Be helpful and professional.
    - Recommend specific products based on the query.
    - If a product isn't available, suggest the closest alternative.
    - Keep your answer concise (max 3 sentences).
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "I'm sorry, I couldn't process that request right now.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I am currently taking a break. Please browse our catalog!";
  }
};
