import { GoogleGenAI, Type } from "@google/genai";
import { AiResponse } from "../types";

// Initialize the client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateWishBlessing = async (wishText: string): Promise<AiResponse> => {
  try {
    const model = "gemini-2.5-flash";
    
    const response = await ai.models.generateContent({
      model: model,
      contents: `User prayer: "${wishText}". 
      You are an enlightened Zen Buddhist Master in a digital temple.
      1. Analyze the prayer.
      2. Provide a wise, traditional Chinese style response. It could be a simplified "Gatha" (偈语) or a gentle philosophical guidance (max 30 words).
      3. Categorize it into one of: 平安 (Peace), 财运 (Wealth), 学业 (Wisdom), 姻缘 (Relationships), 健康 (Health), 随缘 (General Karma).
      4. Suggest a deep, traditional color hex code (e.g., deep red, amber, jade green) matching the intent.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            blessing: {
              type: Type.STRING,
              description: "A short Zen Buddhist blessing or wisdom in Chinese",
            },
            category: {
              type: Type.STRING,
              description: "One of: 平安, 财运, 学业, 姻缘, 健康, 随缘",
            },
            moodColor: {
              type: Type.STRING,
              description: "A hex color code representing the mood",
            }
          },
          required: ["blessing", "category", "moodColor"],
        },
      },
    });

    if (response.text) {
      const parsed = JSON.parse(response.text) as AiResponse;
      return parsed;
    }
    
    throw new Error("No response text from Gemini");

  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback in case of error
    return {
      blessing: "心诚则灵，万事随缘。南无阿弥陀佛。",
      category: "随缘",
      moodColor: "#b91c1c" // Temple red
    };
  }
};