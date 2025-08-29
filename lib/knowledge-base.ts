// lib/knowledge-base.ts
export const knowledgeBase = {
  organizationInfo: {
    name: "Mano Veda",
    description: "AI-powered cognitive health platform for early Alzheimer's detection",
    mission: "To revolutionize cognitive healthcare with AI-powered early Alzheimer detection and personalized care",
    services: [
      "AI Voice Analysis for cognitive assessment",
      "Comprehensive cognitive battery with 12 validated assessment modules",
      "Multilingual support in 12+ languages",
      "Real-time biometric monitoring during assessment",
      "HIPAA compliant data security",
      "Detailed clinical reports with personalized recommendations"
    ],
    contact: {
      email: "supportmanoveda@gmail.com",
      phone: "+91-MANO-VEDA",
      location: "West Bengal"
    }
  },
  
  medicalInfo: {
    alzheimers: {
      description: "Alzheimer's disease is a progressive neurological disorder that causes brain cells to degenerate and die. It's the most common cause of dementia, a continuous decline in thinking, behavioral and social skills that affects a person's ability to function independently.",
      earlySigns: [
        "Memory loss that disrupts daily life",
        "Challenges in planning or solving problems",
        "Difficulty completing familiar tasks",
        "Confusion with time or place",
        "Trouble understanding visual images and spatial relationships",
        "New problems with words in speaking or writing",
        "Misplacing things and losing the ability to retrace steps",
        "Decreased or poor judgment",
        "Withdrawal from work or social activities",
        "Changes in mood and personality"
      ],
      riskFactors: [
        "Age (greatest known risk factor)",
        "Family history and genetics",
        "Down syndrome",
        "Sex (women are more likely to develop Alzheimer's)",
        "Mild cognitive impairment",
        "Past head trauma",
        "Lifestyle and heart health",
        "Sleep patterns"
      ],
      prevention: [
        "Regular physical exercise",
        "Healthy diet rich in fruits and vegetables",
        "Mental stimulation through puzzles and learning",
        "Social engagement",
        "Quality sleep (7-9 hours)",
        "Managing cardiovascular risk factors",
        "Avoiding smoking and excessive alcohol",
        "Stress management"
      ]
    },
    
    cognitiveHealth: {
      importance: "Maintaining cognitive health is essential for quality of life as we age. Good cognitive health allows us to think clearly, learn new skills, and adapt to new situations.",
      assessmentComponents: [
        "Memory (episodic, semantic, working memory)",
        "Attention and concentration",
        "Processing speed",
        "Executive function (planning, problem-solving)",
        "Language skills",
        "Visuospatial abilities"
      ],
      tips: [
        "Engage in regular physical exercise to improve blood flow to the brain",
        "Follow a Mediterranean-style diet rich in omega-3 fatty acids",
        "Get adequate sleep (7-9 hours) to consolidate memories",
        "Stay socially connected to stimulate cognitive function",
        "Practice stress-reduction techniques like meditation",
        "Challenge your brain with new activities and learning",
        "Limit alcohol consumption and avoid smoking",
        "Manage chronic conditions like diabetes and hypertension"
      ]
    }
  },
  
  faqs: [
    {
      question: "How accurate is the Mano Veda AI assessment?",
      answer: "Our AI models have been validated through rigorous scientific studies with leading medical institutions worldwide, achieving up to 94.7% accuracy in detecting early cognitive changes."
    },
    {
      question: "How long does the assessment take?",
      answer: "The complete assessment takes about 20-25 minutes. You can take breaks between sections if needed."
    },
    {
      question: "Is my data secure?",
      answer: "Yes, your data is completely secure and encrypted. We follow HIPAA compliance and never share your information without consent."
    },
    {
      question: "What languages are supported?",
      answer: "We support 12+ languages including English, Spanish, Mandarin, Hindi, Arabic, French, German, Japanese, Korean, Portuguese, Italian, and Russian."
    },
    {
      question: "Can family members help during the assessment?",
      answer: "While we encourage independence, family members can be present for support. However, the assessment responses should be from the individual being assessed."
    },
    {
      question: "How often should I take the assessment?",
      answer: "For monitoring purposes, we recommend taking the assessment every 3-6 months, or as advised by your healthcare provider."
    }
  ],
  
  assessmentInfo: {
    steps: [
      {
        step: 0,
        name: "Welcome",
        description: "Introduction to the assessment process"
      },
      {
        step: 1,
        name: "Voice Analysis",
        description: "Advanced speech pattern recognition to detect cognitive changes through vocal biomarkers"
      },
      {
        step: 2,
        name: "Memory Matching",
        description: "Tests visual memory and recognition abilities"
      },
      {
        step: 3,
        name: "Attention Focus",
        description: "Measures focus and reaction time"
      },
      {
        step: 4,
        name: "Processing Speed",
        description: "Assesses how quickly you can process information"
      },
      {
        step: 5,
        name: "Spatial Reasoning",
        description: "Evaluates understanding of patterns and relationships"
      },
      {
        step: 6,
        name: "Working Memory",
        description: "Tests ability to hold and manipulate information"
      },
      {
        step: 7,
        name: "Number Sequences",
        description: "Assesses logical thinking and pattern recognition"
      },
      {
        step: 8,
        name: "Word Recall",
        description: "Evaluates verbal memory capabilities"
      },
      {
        step: 9,
        name: "Trail Making",
        description: "Tests visual attention and task switching"
      },
      {
        step: 10,
        name: "Clock Drawing",
        description: "Assesses visuospatial and executive function"
      },
      {
        step: 11,
        name: "Verbal Fluency",
        description: "Measures language production and retrieval"
      },
      {
        step: 12,
        name: "MMSE Screening",
        description: "Mini-Mental State Examination for cognitive screening"
      }
    ]
  }
}