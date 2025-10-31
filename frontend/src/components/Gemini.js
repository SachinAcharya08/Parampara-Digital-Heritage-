import { GoogleGenerativeAI } from "@google/generative-ai";

// Load your API key from environment variable
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

// Initialize Gemini model
const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

// Text-only generation
export async function generateContent(prompt) {
  try {
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Sorry, I couldn’t generate a response right now.";
  }
}

// Generation with map/location context
export async function generateContentWithMaps(prompt, location) {
  try {
    const result = await model.generateContent(
      `${prompt} (Location context: ${JSON.stringify(location)})`
    );
    return {
      text: result.response.text(),
      mapUri: "#",
    };
  } catch (error) {
    console.error("Gemini Maps Error:", error);
    return { text: "Unable to fetch map response.", mapUri: "#" };
  }
}

// Default export (optional)
const Gemini = { generateContent, generateContentWithMaps };
export default Gemini;
