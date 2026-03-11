import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export async function generateComponentSuggestion(prompt: string) {
  if (!ai) return null;
  
  const model = "gemini-3-flash-preview";
  const response = await ai.models.generateContent({
    model,
    contents: `You are a web design assistant. Based on this prompt: "${prompt}", suggest a JSON structure for a website component. 
    The structure should follow this TypeScript interface:
    type ComponentType = 'text' | 'button' | 'container' | 'image' | 'input' | 'navbar' | 'footer';
    interface ComponentData {
      id: string;
      type: ComponentType;
      content?: string;
      styles: Record<string, string>;
      children?: ComponentData[];
    }
    Return ONLY the JSON.`,
    config: {
      responseMimeType: "application/json",
    }
  });

  try {
    return JSON.parse(response.text || "{}");
  } catch (e) {
    console.error("Failed to parse AI response", e);
    return null;
  }
}

export async function generateBackendCode(prompt: string) {
  if (!ai) return null;

  const model = "gemini-3.1-pro-preview";
  const response = await ai.models.generateContent({
    model,
    contents: `Generate Node.js Express backend code for the following requirement: "${prompt}". 
    Include routes, middleware, and database integration (using better-sqlite3). 
    Return only the code block.`,
  });

  return response.text;
}

export async function generateFullWebsite(prompt: string) {
  if (!ai) return null;

  const model = "gemini-3.1-pro-preview";
  const response = await ai.models.generateContent({
    model,
    contents: `You are an expert web designer. Create a full website structure based on this request: "${prompt}".
    The output must be a JSON array of components.
    Each component must follow this structure:
    {
      "id": "string",
      "type": "text" | "button" | "container" | "image" | "input" | "navbar" | "footer",
      "content": "string (optional)",
      "styles": { "padding": "string", "margin": "string", "backgroundColor": "string", "color": "string", "borderRadius": "string", "textAlign": "left" | "center" | "right" },
      "children": [ (optional, for containers) ],
      "props": { "src": "string" (for images) }
    }
    Create a complete, professional layout with a navbar, hero section (container with text and button), features section, and footer.
    Return ONLY the JSON array.`,
    config: {
      responseMimeType: "application/json",
    }
  });

  try {
    return JSON.parse(response.text || "[]");
  } catch (e) {
    console.error("Failed to parse AI response", e);
    return null;
  }
}
