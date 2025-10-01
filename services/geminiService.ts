
import { GoogleGenAI } from "@google/genai";

// Assume process.env.API_KEY is configured in the environment
const apiKey = process.env.API_KEY;

if (!apiKey) {
  // In a real app, you'd handle this more gracefully.
  // For this context, we will proceed but expect API calls to fail if no key is provided.
  console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || " " });

export const askAboutCourse = async (courseTitle: string, question: string): Promise<string> => {
  if (!apiKey) {
    return "Error: Gemini API key is not configured. Please contact the administrator.";
  }

  const prompt = `You are an expert AI assistant for the Tan Cang Saigon Learning Management System. A user is asking a question about the course titled "${courseTitle}".

User's Question: "${question}"

Based on general knowledge of this course topic, provide a helpful and concise answer. Do not invent details about the course structure or materials, but answer the underlying question about the subject matter itself.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 1,
        topK: 32,
        maxOutputTokens: 256,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API call failed:", error);
    return "Sorry, I encountered an error while trying to answer your question. Please try again later.";
  }
};
