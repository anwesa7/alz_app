"use client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Brain,
  Sparkles,
  ArrowRight,
  Shield,
  Globe,
  Users,
  Heart,
  Target,
  Star,
  CheckCircle,
  BarChart3,
  Activity,
  Phone,
  Mail,
  MapPin,
  User,
  MessageSquare,
  Quote,
  TrendingUp,
  AlertTriangle,
  Building2,
  Briefcase
} from "lucide-react"
import Link from "next/link"
import { MannuAssistant } from "@/components/ai-assistant-mannu"

export default function HomePage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [showMannu, setShowMannu] = useState(false)

  const testimonials = [
    {
      name: "Dr. Sarah Johnson",
      role: "Neurologist, Mayo Clinic",
      content:
        "Mano Veda AI has revolutionized how we conduct preliminary cognitive assessments. The accuracy and depth of analysis is remarkable.",
      rating: 5,
      image: "/placeholder-user.jpg",
    },
    {
      name: "Michael Chen",
      role: "Patient, Age 67",
      content:
        "The assessment was comprehensive yet easy to understand. Mannu, the AI assistant, made me feel comfortable throughout the entire process.",
      rating: 5,
      image: "/placeholder-user.jpg",
    },
    {
      name: "Dr. Maria Rodriguez",
      role: "Geriatrician, Johns Hopkins",
      content:
        "The multilingual support and detailed reporting make this an invaluable tool for diverse patient populations.",
      rating: 5,
      image: "/placeholder-user.jpg",
    },
    {
      name: "James Wilson",
      role: "Caregiver",
      content:
        "Being able to monitor my father's cognitive health regularly has given our family peace of mind and early intervention opportunities.",
      rating: 5,
      image: "/placeholder-user.jpg",
    },
  ]

  const globalStats = [
    { label: "Alzheimer's Patients by 2030", value: "32M", icon: Users, color: "from-red-500 to-pink-500" },
    { label: "Early Detection Rate", value: "16%", icon: Activity, color: "from-orange-500 to-yellow-500" },
    { label: "Suffers Due To Late Detection", value: "60% - 70%", icon: TrendingUp, color: "from-blue-500 to-cyan-500" },
    { label: "AI Accuracy Rate", value: "94.7%", icon: Brain, color: "from-purple-500 to-pink-500" },
  ]

  const globalImpactStats = [
    {
      title: "Global Alzheimer's Crisis",
      stats: [
        { label: "Current Global Cases", value: "55M", description: "People living with dementia worldwide" },
        { label: "Projected by 2030", value: "78M", description: "Expected cases without intervention" },
        { label: "Economic Impact", value: "$1.3T", description: "Annual global cost of dementia care" },
        { label: "Undiagnosed Cases", value: "75%", description: "People with dementia lack proper diagnosis" },
      ],
    },
    {
      title: "Early Detection Impact",
      stats: [
        { label: "Detection Improvement", value: "6 Years", description: "Earlier than traditional methods" },
        { label: "Cost Reduction", value: "40%", description: "In long-term care expenses" },
        { label: "Quality of Life", value: "85%", description: "Improvement with early intervention" },
        { label: "Family Preparedness", value: "90%", description: "Better planning and support" },
      ],
    },
  ]

  const scientificFeatures = [
    {
      title: "AI-Powered Voice Analysis",
      description: "Advanced speech pattern recognition detects subtle cognitive changes through vocal biomarkers.",
      icon: Brain,
      accuracy: "94.7%",
    },
    {
      title: "Comprehensive Cognitive Battery",
      description:
        "12 validated assessment modules covering memory, attention, processing speed, and executive function.",
      icon: Target,
      accuracy: "91.2%",
    },
    {
      title: "Real-time Biometric Monitoring",
      description: "Continuous monitoring of stress levels, heart rate, and focus during assessment.",
      icon: Heart,
      accuracy: "89.5%",
    },
    {
      title: "Multilingual Processing",
      description: "Natural language processing in 12+ languages with cultural adaptation.",
      icon: Globe,
      accuracy: "96.3%",
    },
  ]

  const businessPlans = [
    {
      title: "Personal",
      price: "2500rs/mo",
      description: "Unlimited personal cognitive health assessments. Easy-to-understand reports with AI-driven insights. Early detection alerts with lifestyle recommendations. Secure data storage with full privacy control. Optional caregiver/family sharing feature.",
      features: ["Up to 50 assessments/month", "Basic analytics dashboard", "Email support"],
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Research",
      price: "Need to discuss(Scholarship available)",
      description: "Access anonymized cognitive health datasets for large-scale studies. Advanced analytics dashboards with export capabilities.Customizable cognitive assessments for experimental protocols Collaboration features for multi-center studies. Dedicated research support and data compliance assistance.",
  
      features: ["Unlimited assessments", "Advanced analytics", "HIPAA-compliant reports", "Priority support"],
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Hospital or Organization",
      price: "Need to discuss",
      description: "Scalable cognitive assessments for patients and staff. HIPAA-compliant reporting integrated into existing workflows. Multilingual support for diverse patient populations. Priority support + training for medical teams. Enterprise options: on-premise deployment, custom integrations, and 24/7 support.",
      features: ["Custom integrations", "Dedicated account manager", "On-premise deployment option", "24/7 premium support"],
      color: "from-emerald-500 to-green-500",
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [testimonials.length])

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* existing sections above remain unchanged */}

      {/* Business Subscription Section */}
      <section id="business-subscription" className="relative z-30 py-32 px-4 bg-gradient-to-br from-gray-900/40 to-black/40">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black text-white mb-8">
              Subscription for
              <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Businesses
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Empower your healthcare practice with AI-powered cognitive assessments tailored for organizations of all sizes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {businessPlans.map((plan, index) => (
              <Card
                key={index}
                className="bg-gradient-to-br from-gray-900/50 to-black/50 border border-white/10 backdrop-blur-xl shadow-2xl hover:scale-105 transition-all duration-500"
              >
                <CardContent className="p-8 flex flex-col justify-between h-full">
                  <div>
                    <div
                      className={`w-16 h-16 bg-gradient-to-br ${plan.color} rounded-2xl flex items-center justify-center mb-6 shadow-2xl`}
                    >
                      {plan.title === "Enterprise" ? <Building2 className="h-8 w-8 text-white" /> : <Briefcase className="h-8 w-8 text-white" />}
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-2">{plan.title}</h3>
                    <p className="text-2xl font-semibold text-purple-300 mb-4">{plan.price}</p>
                    <p className="text-gray-300 mb-6">{plan.description}</p>
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-center space-x-3 text-gray-300">
                          <CheckCircle className="h-5 w-5 text-emerald-400" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-auto">
                    {plan.title === "Enterprise" ? (
                      <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                        Contact Sales
                      </Button>
                    ) : (
                      <Button className={`w-full bg-gradient-to-r ${plan.color} hover:opacity-90`}>
                        Subscribe Now
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-30 border-t border-white/10 bg-black/50 backdrop-blur-xl">
        {/* existing footer code */}
      </footer>

      {/* Mannu AI Assistant */}
      {showMannu && <MannuAssistant isFixed={true} onClose={() => setShowMannu(false)} />}

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
