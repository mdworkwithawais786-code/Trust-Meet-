import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateIcebreaker = async (interests: string[]): Promise<string> => {
  if (!apiKey) return "Hey! I see we have some similar interests. How's your week going?";

  try {
    const prompt = `Generate a short, fun, and witty dating app icebreaker message for someone interested in: ${interests.join(', ')}. Keep it under 20 words. Gen-Z style.`;
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text.replace(/"/g, '') || "Hey! Nice profile!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Hey! Your profile looks cool!";
  }
};

export const checkMessageSafety = async (message: string): Promise<{ safe: boolean; reason?: string }> => {
    if (!apiKey) return { safe: true };

    try {
        const prompt = `Analyze this dating app message for safety. Is it safe, respectful, and appropriate? Respond with ONLY JSON: {"safe": boolean, "reason": "short reason if unsafe"}. Message: "${message}"`;
        const response = await ai.models.generateContent({
             model: 'gemini-2.5-flash',
             contents: prompt,
             config: { responseMimeType: 'application/json' }
        });
        const json = JSON.parse(response.text);
        return json;
    } catch (e) {
        return { safe: true };
    }
}
