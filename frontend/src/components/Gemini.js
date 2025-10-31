// Mocked for frontend dev

export async function generateContent(prompt) {
  await new Promise(resolve => setTimeout(resolve, 500)); 
  return "This is a mock AI summary.";
}

export async function generateContentWithMaps(prompt, location) {
  await new Promise(resolve => setTimeout(resolve, 500));
  return { text: "Mock location found.", mapUri: "#" };
}

// Optional default export if you want to import all functions under one object
const Gemini = { generateContent, generateContentWithMaps };
export default Gemini;
