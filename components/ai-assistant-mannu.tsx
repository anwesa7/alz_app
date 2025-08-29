// components/MannuChat.tsx
"use client"

import React from "react"

// Step-specific context helper
const stepContexts: Record<string, string> = {
  intro: "You're just starting the assessment. ",
  memory: "We're focusing on memory. ",
  attention: "We're testing attention and focus. ",
  language: "This step is about language skills. ",
  visuospatial: "This one checks visuospatial ability. ",
  executive: "We're testing executive function. ",
  calculation: "This step measures calculation ability. ",
  orientation: "We're checking orientation awareness. ",
  results: "We're preparing your results. ",
}

// Define translation type
export interface MannuTranslations {
  assessment: string
  brainTips: string[]
  encouragement: string[]
}

// Mannu response generator
export function generateMannuResponse(
  input: string,
  step: string,
  t: MannuTranslations
): string {
  const normalizedInput = input.toLowerCase()

  const greetingWords = ["hello", "hi", "hey", "greetings"]
  const testWords = ["test", "assessment", "exam", "quiz"]
  const brainWords = ["brain", "memory", "cognitive", "thinking", "focus"]
  const encourageWords = ["hard", "difficult", "struggling", "tired", "anxious"]

  // Greeting
  if (greetingWords.some((word) => normalizedInput.includes(word))) {
    return `Hello! I'm Mannu, your friendly AI health assistant. ${
      stepContexts[step] || ""
    }I'm here to guide you through your cognitive assessment and answer any questions. What would you like to know?`
  }

  // Test-related
  if (testWords.some((word) => normalizedInput.includes(word))) {
    return `${stepContexts[step] || ""}${t.assessment}`
  }

  // Brain-related
  if (brainWords.some((word) => normalizedInput.includes(word))) {
    const randomTip =
      t.brainTips[Math.floor(Math.random() * t.brainTips.length)]
    return `Here's a great brain health tip: ${randomTip} Would you like to know more about maintaining cognitive wellness?`
  }

  // Encouragement
  if (encourageWords.some((word) => normalizedInput.includes(word))) {
    const randomEncouragement =
      t.encouragement[Math.floor(Math.random() * t.encouragement.length)]
    return `${randomEncouragement} ${stepContexts[step] || ""}Keep going - you're making excellent progress!`
  }

  // How does it work?
  if (
    normalizedInput.includes("how") &&
    (normalizedInput.includes("work") || normalizedInput.includes("function"))
  ) {
    return `${stepContexts[step] || ""}Each test in our assessment is scientifically designed to measure specific cognitive functions. The AI analyzes your responses, reaction times, and patterns to provide insights into your brain health. Everything is secure and private!`
  }

  // Results / report
  if (
    normalizedInput.includes("result") ||
    normalizedInput.includes("score") ||
    normalizedInput.includes("report")
  ) {
    return `After completing all tests, you'll receive a comprehensive report showing your cognitive strengths and areas for attention. ${
      stepContexts[step] || ""
    }The results include personalized recommendations and, if needed, suggestions for follow-up care.`
  }

  // Default responses (fallback)
  const defaultResponses = [
    `That's an interesting question! ${stepContexts[step] || ""}Let me help you with that. Could you tell me more about what you'd like to know?`,
    `I appreciate you sharing that with me. ${stepContexts[step] || ""}How can I best support you right now?`,
    `Thanks for talking with me! ${stepContexts[step] || ""}I'm here to make this experience as comfortable as possible. What's on your mind?`,
    `I'm listening and here to help! ${stepContexts[step] || ""}Feel free to ask me anything about the assessment or brain health in general.`,
    `That's a great point! ${stepContexts[step] || ""}I want to make sure you feel supported throughout this process. How are you feeling so far?`,
  ]

  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
}
