
import { GoogleGenAI, Type } from "@google/genai";
import { AIInsight } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getCategoryInsight = async (category: string): Promise<AIInsight> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide an interesting, deep-dive insight about the topic of ${category} suitable for the Discovery Channel. 
      Include a compelling title, a brief educational paragraph, and one surprising "Did You Know?" fact.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            content: { type: Type.STRING },
            fact: { type: Type.STRING },
          },
          required: ["title", "content", "fact"]
        }
      }
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Error fetching Gemini insight:", error);
    return {
      title: `Exploring ${category}`,
      content: "We're currently exploring this topic further. Stay tuned for more amazing discoveries from around the world and beyond.",
      fact: "The Earth's core is as hot as the surface of the sun!"
    };
  }
};
