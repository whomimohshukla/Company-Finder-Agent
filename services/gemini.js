import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// List of free tier models to try in order (best to fallback)
const FREE_MODELS = [
  'gemini-3.8-flash',       // Latest and best
  'gemini-3.6-flash',       // Previous gen, still good
  'gemini-3.5-flash-lite',  // Lite version, fast and cheap
  'gemini-2.5-flash-lite',  // Older but stable
  'gemini-1.5-flash-002',   // Fallback stable
];

export async function generateJson(prompt) {
  const enhancedPrompt = prompt + "\n\nIMPORTANT: Return ONLY valid JSON, no markdown formatting.";
  
  // Try each model until one works
  for (let i = 0; i < FREE_MODELS.length; i++) {
    const modelName = FREE_MODELS[i];
    
    try {
      console.log(`Trying model: ${modelName}`);
      
      const model = genAI.getGenerativeModel({ 
        model: modelName,
        generationConfig: {
          temperature: 0.7,
        }
      });
      
      const result = await model.generateContent(enhancedPrompt);
      const response = result.response;
      const text = response.text();
      
      // Extract JSON from markdown code blocks if present
      const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/) || text.match(/```\n([\s\S]*?)\n```/);
      const jsonText = jsonMatch ? jsonMatch[1] : text;
      
      console.log(`✓ Success with model: ${modelName}`);
      return JSON.parse(jsonText.trim());
      
    } catch (error) {
      console.log(`✗ Model ${modelName} failed: ${error.message}`);
      
      // If this is the last model, throw the error
      if (i === FREE_MODELS.length - 1) {
        throw new Error(`All models failed. Last error: ${error.message}`);
      }
      
      // Otherwise, try the next model
      console.log(`Trying next fallback model...`);
      continue;
    }
  }
}
