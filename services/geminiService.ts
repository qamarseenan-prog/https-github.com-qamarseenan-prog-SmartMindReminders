import { GoogleGenAI, Type } from "@google/genai";
import { AIParsedReminder, Priority, Category } from "../types";

const apiKey = process.env.API_KEY;

// Initialize Gemini Client
// We use a getter to ensure we grab the key at runtime if it changes (though usually static in this env)
const getAIClient = () => {
  if (!apiKey) {
    console.warn("API_KEY is missing from environment variables.");
  }
  return new GoogleGenAI({ apiKey: apiKey || "" });
};

export const parseReminderWithAI = async (userInput: string): Promise<AIParsedReminder | null> => {
  const ai = getAIClient();
  const now = new Date().toISOString();

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Current time is: ${now}. User input: "${userInput}"`,
      config: {
        systemInstruction: `You are an intelligent personal assistant. Your task is to extract reminder details from the user's natural language input.
        
        Rules:
        1. Infer the 'dueTime' based on the current time provided. Return it in absolute ISO 8601 format (e.g., 2023-10-27T14:00:00.000Z).
        2. If no specific time is mentioned, set 'dueTime' to null.
        3. Infer a 'title' (short summary) and a 'description' (more details if available, otherwise empty).
        4. Infer 'priority' (LOW, MEDIUM, HIGH) based on urgency words (e.g., "urgent", "ASAP" -> HIGH). Default to MEDIUM.
        5. Infer 'category' (WORK, PERSONAL, SHOPPING, HEALTH, FINANCE, OTHER) based on context.
        `,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            dueTime: { type: Type.STRING, nullable: true },
            priority: {
              type: Type.STRING,
              enum: [Priority.LOW, Priority.MEDIUM, Priority.HIGH]
            },
            category: {
              type: Type.STRING,
              enum: [Category.WORK, Category.PERSONAL, Category.SHOPPING, Category.HEALTH, Category.FINANCE, Category.OTHER]
            },
          },
          required: ["title", "priority", "category"],
        },
      },
    });

    const text = response.text;
    if (!text) return null;

    const parsed = JSON.parse(text) as AIParsedReminder;
    return parsed;

  } catch (error) {
    console.error("Error parsing reminder with AI:", error);
    // Fallback if AI fails: create a basic reminder from text
    return {
      title: userInput,
      description: "",
      dueTime: null,
      priority: Priority.MEDIUM,
      category: Category.OTHER
    };
  }
};
