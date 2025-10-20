
import { GoogleGenAI, Type } from "@google/genai";
import type { Song } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("Gemini API key not found. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      id: { type: Type.STRING },
      title: { type: Type.STRING },
      artist: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          name: { type: Type.STRING },
        },
      },
      albumArt: { type: Type.STRING },
      duration: { type: Type.NUMBER },
      lyrics: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            time: { type: Type.NUMBER },
            text: { type: Type.STRING },
          },
        },
      },
    },
  },
};

export const generateMusicRecommendations = async (prompt: string): Promise<Song[]> => {
  if (!API_KEY) {
    throw new Error("API key is not configured.");
  }
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Based on the following music preference: "${prompt}", generate a list of 5 fictional song recommendations. The album art should be a https://picsum.photos/seed/YOUR_SEED/500/500 URL. Ensure lyrics have at least 5 lines.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const jsonText = response.text.trim();
    const recommendations = JSON.parse(jsonText);
    return recommendations as Song[];
  } catch (error) {
    console.error("Error generating recommendations:", error);
    throw new Error("Failed to get recommendations from AI.");
  }
};
