import { GoogleGenAI, Type } from "@google/genai";
import { GestureType, GestureResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const detectGesture = async (base64Image: string): Promise<GestureType> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: base64Image,
            },
          },
          {
            text: `Analyze the person's hand gestures in this image.
            - If they are crossing their arms or hands in an 'X' shape, return "CROSS".
            - If they are making a fist with one or both hands, return "FIST".
            - Otherwise, return "NONE".
            `
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            gesture: {
              type: Type.STRING,
              enum: [GestureType.CROSS, GestureType.FIST, GestureType.NONE],
            },
          },
          required: ["gesture"],
        },
      },
    });

    const text = response.text;
    if (!text) return GestureType.UNKNOWN;

    const result = JSON.parse(text) as GestureResponse;
    return result.gesture;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return GestureType.UNKNOWN;
  }
};
