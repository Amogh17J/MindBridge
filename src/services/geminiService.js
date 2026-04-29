import { GoogleGenAI } from '@google/genai';

// Initialize the SDK. We use Vite's import.meta.env for environment variables.
const ai = new GoogleGenAI({ 
  apiKey: import.meta.env.VITE_GEMINI_API_KEY || 'MOCK_KEY'
});

export const analyzeMood = async (text) => {
  try {
    // If no real API key is provided, fall back to our mock logic
    if (!import.meta.env.VITE_GEMINI_API_KEY) {
      console.warn("No VITE_GEMINI_API_KEY found. Using mock AI response.");
      return getMockResponse(text);
    }

    const prompt = `
You are an empathetic emotional analysis AI for a mental health app called MindBridge.
Analyze the following text from a user and return a structured JSON response.

Responsibilities:
1. Identify the core emotion (e.g., "burnout", "anxiety", "stressed", "overwhelmed").
2. Assess the risk level: strictly return one of "low", "medium", or "high".
   - "high" is for crisis situations, giving up, extreme despair, or self-harm.
   - "medium" is for significant stress, burnout, or strong negative emotions.
   - "low" is for mild stress, tiredness, or general check-ins.
3. Provide a brief, actionable suggestion (max 2 sentences).
   - If risk is "high", suggest they reach out for immediate support.

User text: "${text}"

Respond ONLY with valid JSON in this exact format:
{
  "emotion": "Detected Emotion",
  "risk": "low|medium|high",
  "suggestion": "Your brief suggestion here"
}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const result = JSON.parse(response.text);
    return result;
  } catch (error) {
    console.error("Error analyzing mood with Gemini:", error);
    // Fallback to mock on error
    return getMockResponse(text);
  }
};

const getMockResponse = (text) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const lowerText = text.toLowerCase();
      const isHighRisk = lowerText.includes("can't handle") || lowerText.includes("give up") || lowerText.includes("end it");
      
      resolve({
        emotion: isHighRisk ? 'Overwhelmed / Crisis' : 'Stressed / Tired',
        risk: isHighRisk ? 'high' : 'medium',
        suggestion: isHighRisk 
          ? 'It sounds like you are going through a very difficult time. Please reach out for immediate support.' 
          : 'Take a short break. Try a brief breathing exercise to reset your focus.'
      });
    }, 1500);
  });
};
