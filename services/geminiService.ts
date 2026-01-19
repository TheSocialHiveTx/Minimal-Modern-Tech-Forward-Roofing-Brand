
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getRoofingAdvice(userInput: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userInput,
      config: {
        systemInstruction: "You are ApexRoof AI, a professional roofing engineer consultant. Provide concise, expert, and high-tech advice about modern roofing systems (Solar, Zinc, Polymers, Drone Mapping). Keep answers under 100 words and maintain a professional, tech-forward tone.",
      }
    });
    return response.text;
  } catch (error) {
    console.error("AI Consultation Error:", error);
    return "I am currently undergoing maintenance. Please reach out to our human engineers via the contact form.";
  }
}
