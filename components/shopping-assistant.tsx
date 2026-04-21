"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Send, Settings } from "lucide-react"
import { ChatProductCard } from "@/components/chat-product-card"
import { useAuth } from "@/lib/auth-context"
import { scoreProductsForShopping } from "@/lib/shopping-recommendations"
import { products } from "@/lib/products"
import { FilledController } from "@/components/filled-controller"

interface Message {
  id: string
  type: "user" | "assistant"
  content: string
  productIds?: string[]
  step?: string
}

const CHAT_STEPS = ["budget", "usage", "ram", "storage", "compatibility"]

const STEP_QUESTIONS: Record<string, string> = {
  budget: "What's your budget range? (e.g., under ₹40,000, ₹40k-₹80k, ₹80k-₹1.5L, ₹1.5L+)",
  usage: "What will you primarily use these components for? (Gaming, Office Work, Video Editing, AI/ML, or Mixed Workload)",
  ram: "How much RAM do you need? (8GB, 16GB, 32GB, 64GB+, or not sure)",
  storage: "Storage preference? (SSD for speed, HDD for capacity, or a mix)",
  compatibility: "Are you building a desktop or upgrading a laptop? (or either works)",
}

const STEP_SUGGESTIONS: Record<string, string[]> = {
  budget: ["Under ₹80,000", "₹80,000 - ₹1,60,000", "₹1,60,000 - ₹2,50,000", "No specific budget"],
  usage: ["Gaming", "Video Editing", "Programming & AI", "General Office Work"],
  ram: ["16GB", "32GB", "64GB", "Not sure"],
  storage: ["1TB NVMe SSD", "2TB NVMe SSD", "500GB SSD + 2TB HDD"],
  compatibility: ["New Desktop Build", "Laptop Upgrade", "Just browsing"],
}

export default function ShoppingAssistant() {
  const { submitUserLead } = useAuth()
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "assistant",
      content: "Welcome to TechStore AI Shopping Assistant! I'll help you find the perfect components for your needs.",
      step: "intro",
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [preferences, setPreferences] = useState<Record<string, string>>({})
  const [showPreferences, setShowPreferences] = useState(false)
  const [recommendationsShown, setRecommendationsShown] = useState(false)

  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  useEffect(() => {
    // Check if we need to add the first question (Budget)
    // We do this if we only have the greeting and no other messages
    if (messages.length === 1 && messages[0].step === "intro") {
      const timer = setTimeout(() => {
        setMessages((prev) => {
          // Double check that we haven't already added the budget question
          if (prev.some((m) => m.step === CHAT_STEPS[0])) return prev

          const initialQuestion: Message = {
            id: "budget-question", // Fixed ID to prevent key prop duplication issues slightly
            type: "assistant",
            content: STEP_QUESTIONS[CHAT_STEPS[0]],
            step: CHAT_STEPS[0],
          }
          return [...prev, initialQuestion]
        })
      }, 800)

      return () => clearTimeout(timer)
    }
  }, [messages])

  useEffect(() => {
    if (recommendationsShown && Object.keys(preferences).length > 0) {
      submitUserLead(preferences).catch((error) => console.error("Failed to submit lead:", error))
    }
  }, [recommendationsShown, preferences, submitUserLead])

  const handleSend = async (text?: string) => {
    const messageContent = text || input
    if (!messageContent.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: messageContent,
    }
    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    setTimeout(() => {
      const currentStepKey = CHAT_STEPS[currentStep]
      const newPreferences = { ...preferences, [currentStepKey]: messageContent }
      setPreferences(newPreferences)

      let assistantContent = ""
      const nextStep = currentStep + 1
      let recommendedProductIds: string[] = []

      if (nextStep < CHAT_STEPS.length) {
        assistantContent = STEP_QUESTIONS[CHAT_STEPS[nextStep]]
        setCurrentStep(nextStep)
      } else {
        const recommended = scoreProductsForShopping(newPreferences)
        recommendedProductIds = recommended.map((p) => p.id)
        assistantContent =
          "Great! Here are my top product recommendations based on your preferences. Click any product to add it to your cart!"
        setRecommendationsShown(true)
      }

      const assistantMessage: Message = {
        id: Date.now().toString(),
        type: "assistant",
        content: assistantContent,
        productIds: recommendedProductIds,
        step: nextStep < CHAT_STEPS.length ? CHAT_STEPS[nextStep] : "results",
      }
      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)
    }, 800)
  }

  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-black via-zinc-950 to-black relative overflow-hidden font-sans pt-32">
      {/* Animated RGB Ring Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <div className="relative scale-125">
          {/* Subtle rotating RGB glow ring */}
          <div className="absolute inset-0 -m-20 animate-rgb-rotate opacity-40">
            <div className="h-full w-full rounded-full bg-gradient-conic from-cyan-500 via-purple-500 to-pink-500 blur-3xl" />
          </div>

          {/* Pulsing inner glow */}
          <div className="absolute inset-0 -m-12 animate-pulse-slow opacity-30">
            <div className="h-full w-full rounded-full bg-gradient-radial from-cyan-400/30 to-transparent blur-2xl" />
          </div>

          {/* The actual controller (with its own glow) */}
          <FilledController glow={true} />
        </div>
      </div>

      <div className="relative z-10 flex flex-col h-full">
        {/* Messages Area */}
        {/* Flex-1 fills available space, overflow-y-auto enables scrolling within that space */}
        <div className="flex-1 overflow-y-auto space-y-8 p-6 md:p-10 pb-4 scrollbar-hide">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === "user" ? "justify-end" : "justify-start"} animate-fade-in-up`}
            >
              <div
                className={`max-w-xl relative ${message.type === "user"
                  ? "bg-gradient-to-r from-cyan-600 to-purple-600 text-white rounded-2xl rounded-tr-none px-6 py-4 shadow-xl"
                  : "bg-zinc-900/80 backdrop-blur-md border border-zinc-800/50 text-zinc-100 rounded-2xl rounded-tl-none px-6 py-4 shadow-lg"
                  }`}
              >
                {message.type === "assistant" && (
                  <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-2 block">
                    AI Assistant
                  </span>
                )}
                <p className="text-base md:text-lg leading-relaxed">{message.content}</p>

                {message.productIds && message.productIds.length > 0 && (
                  <div className="mt-6 grid grid-cols-1 gap-4 w-full max-w-md">
                    {message.productIds.map((productId) => {
                      const product = products.find((p: any) => p.id === productId)
                      return product ? <ChatProductCard key={productId} product={product} /> : null
                    })}
                  </div>
                )}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start animate-fade-in-up">
              <div className="bg-zinc-900/80 backdrop-blur-md border border-zinc-800/50 rounded-2xl rounded-tl-none px-6 py-4 shadow-lg">
                <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-2 block">
                  AI Assistant
                </span>
                <div className="flex gap-2">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.15s]" />
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.3s]" />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area - Now static/relative in the flex container */}
        <div className="w-full bg-black/90 backdrop-blur-xl border-t border-zinc-800 p-6 md:p-10 z-20">
          <div className="max-w-4xl mx-auto">
            {/* Smart Suggestions */}
            {!isLoading && !recommendationsShown && currentStep < CHAT_STEPS.length && (
              <div className="flex flex-wrap gap-2 mb-4 animate-fade-in-up">
                {STEP_SUGGESTIONS[CHAT_STEPS[currentStep]]?.map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => handleSend(suggestion)}
                    className="px-4 py-2 rounded-full border border-zinc-700 bg-zinc-900/80 hover:bg-zinc-800 text-zinc-300 text-sm backdrop-blur-md transition-all hover:scale-105 active:scale-95 shadow-sm"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            <div className="flex gap-4">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !isLoading && handleSend()}
                placeholder={isLoading ? "Thinking..." : "Type your answer..."}
                disabled={isLoading}
                className="flex-1 h-14 rounded-full bg-zinc-900/70 backdrop-blur border-zinc-700 text-white placeholder:text-zinc-500 focus:ring-2 focus:ring-cyan-500 text-lg px-6"
              />
              <Button
                onClick={() => handleSend()}
                disabled={isLoading}
                size="icon"
                className="h-14 w-14 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white shadow-lg transition-all"
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>

            <div className="mt-4 flex justify-between items-center text-xs text-zinc-500">
              <p>Press Enter to send</p>
              {Object.keys(preferences).length > 0 && (
                <button
                  onClick={() => setShowPreferences(!showPreferences)}
                  className="hover:text-zinc-300 transition-colors flex items-center gap-1"
                >
                  <Settings size={14} />
                  {showPreferences ? "Hide" : "Show"} Preferences
                </button>
              )}
            </div>

            {showPreferences && Object.keys(preferences).length > 0 && (
              <div className="mt-4 animate-fade-in">
                <Card className="p-5 bg-zinc-900/70 backdrop-blur border-zinc-800/50 rounded-2xl">
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                    {Object.entries(preferences).map(([key, value]) => (
                      <div key={key}>
                        <p className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">{key}</p>
                        <p className="text-zinc-200 font-medium mt-1 truncate">{value}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}