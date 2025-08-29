// lib/config.ts
export const config = {
  openai: {
    apiKey: process.env.OPENAI_API_KEY || "",
    model: "gpt-3.5-turbo",
  },
  ai: {
    // Threshold for when to use AI vs rule-based responses
    // If a response confidence is below this threshold, use AI
    confidenceThreshold: 0.7,
  }
}