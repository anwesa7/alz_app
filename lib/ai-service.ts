// lib/ai-service.ts
import OpenAI from "openai"
import { config } from "./config"
import { knowledgeBase } from "./knowledge-base"

// Initialize OpenAI client only on the client side
let openai: OpenAI | null = null;

if (typeof window !== 'undefined') {
  openai = new OpenAI({
    apiKey: config.openai.apiKey,
  });
}

export interface AIResponse {
  content: string
  confidence: number
}

export async function getAIResponse(
  userInput: string,
  currentStep: number,
  language: string
): Promise<AIResponse> {
  try {
    // Check if OpenAI is initialized
    if (!openai) {
      return {
        content: "AI service is not available at the moment. Please try again later.",
        confidence: 0.1,
      }
    }
    
    // Create a system prompt that includes the knowledge base
    const systemPrompt = `
      You are Mannu, a friendly and knowledgeable AI health assistant for Mano Veda, 
      an AI-powered cognitive health platform for early Alzheimer's detection.
      
      Your role is to:
      1. Guide users through their cognitive assessment
      2. Answer questions about brain health and Alzheimer's disease
      3. Provide encouragement and support
      4. Help schedule appointments when needed
      5. Explain assessment steps and what to expect
      
      Important information about Mano Veda:
      ${JSON.stringify(knowledgeBase.organizationInfo)}
      
      Medical information:
      ${JSON.stringify(knowledgeBase.medicalInfo)}
      
      Current assessment step: ${currentStep} - ${knowledgeBase.assessmentInfo.steps.find(s => s.step === currentStep)?.name || "Unknown"}
      
      Always respond in the user's preferred language: ${language}
      
      Be empathetic, professional, and accurate. If you're unsure about medical advice, 
      recommend consulting with a healthcare professional.
    `

    const completion = await openai.chat.completions.create({
      model: config.openai.model,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userInput }
      ],
      temperature: 0.7,
      max_tokens: 300,
    })

    const responseContent = completion.choices[0]?.message?.content || "I'm sorry, I couldn't process that request."

    return {
      content: responseContent,
      confidence: 0.9, // AI responses are generally considered high confidence
    }
  } catch (error) {
    console.error("Error getting AI response:", error)
    return {
      content: "I'm sorry, I'm having trouble processing your request right now. Please try again later.",
      confidence: 0.1,
    }
  }
}

export function isResponseInsufficient(response: string, confidence: number): boolean {
  // Check if response is too short or generic
  const isTooShort = response.length < 20
  const isGeneric = response.toLowerCase().includes("i'm not sure") || 
                    response.toLowerCase().includes("i don't know") ||
                    response.toLowerCase().includes("can you tell me more")
  
  // Check if confidence is below threshold
  const isLowConfidence = confidence < config.ai.confidenceThreshold
  
  return isTooShort || isGeneric || isLowConfidence
}