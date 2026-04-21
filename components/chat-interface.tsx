"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Send, Settings } from "lucide-react"
import ProductCard from "@/components/product-card"
import { useAuth } from "@/lib/auth-context"
import { scoreProducts, type Product } from "@/lib/ai-recommendations"

interface Message {
  id: string
  type: "user" | "assistant"
  content: string
  products?: Product[]
  step?: string
}

const CHAT_STEPS = ["budget", "ram", "storage", "usage", "display"]

const STEP_QUESTIONS: Record<string, string> = {
  budget: "What's your budget range? (e.g., ₹40k-₹65k, ₹65k-₹1L, ₹1L-₹1.6L, ₹1.6L+)",
  ram: "How much RAM do you need? (8GB, 16GB, 32GB, or 64GB+)",
  storage: "What storage capacity? (256GB, 512GB, 1TB, 2TB, or more)",
  usage:
    "What's your primary use case? (Student, Office Work, Gaming, Video/3D Editing, AI Development, or Mixed Workload)",
  display: "Any display preferences? (Resolution, refresh rate, screen size, or prefer portability?)",
}

export default function ChatInterface() {
  const { submitUserLead } = useAuth()
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "assistant",
      content:
        "👋 Welcome to AI Configuration Advisor! I'm here to help you find the perfect hardware setup. Let's start by learning about your needs.",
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
    if (messages.length === 1) {
      setTimeout(() => {
        const initialQuestion: Message = {
          id: Date.now().toString(),
          type: "assistant",
          content: STEP_QUESTIONS[CHAT_STEPS[0]],
          step: CHAT_STEPS[0],
        }
        setMessages((prev) => [...prev, initialQuestion])
      }, 500)
    }
  }, [messages.length])

  useEffect(() => {
    if (recommendationsShown && Object.keys(preferences).length > 0) {
      submitUserLead(preferences).catch((error) => console.error("Failed to submit lead:", error))
    }
  }, [recommendationsShown, preferences, submitUserLead])

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: input,
    }
    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    setTimeout(() => {
      const currentStepKey = CHAT_STEPS[currentStep]
      const newPreferences = { ...preferences, [currentStepKey]: input }
      setPreferences(newPreferences)

      let assistantContent = ""
      const nextStep = currentStep + 1
      let recommendedProducts: Product[] = []
      let shouldShowProducts = false

      if (nextStep < CHAT_STEPS.length) {
        assistantContent = STEP_QUESTIONS[CHAT_STEPS[nextStep]]
        setCurrentStep(nextStep)
      } else {
        recommendedProducts = scoreProducts(newPreferences)
        assistantContent =
          "Perfect! Based on your preferences, here are my top 3 recommendations tailored for your needs. Click on any to learn more!"
        shouldShowProducts = true
        setRecommendationsShown(true)
      }

      const assistantMessage: Message = {
        id: Date.now().toString(),
        type: "assistant",
        content: assistantContent,
        products: recommendedProducts,
        step: nextStep < CHAT_STEPS.length ? CHAT_STEPS[nextStep] : "results",
      }
      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)
    }, 600)
  }

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] bg-background relative overflow-hidden">
      {/* Animated background for Gamer mode */}
      <div className="absolute inset-0 opacity-0 dark:opacity-100 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full mix-blend-screen filter blur-3xl opacity-5 animate-pulse"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent rounded-full mix-blend-screen filter blur-3xl opacity-5 animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="relative z-10 flex flex-col h-full">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto space-y-4 p-4 md:p-6">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-2xl ${message.type === "user"
                    ? "bg-primary text-primary-foreground rounded-2xl rounded-tr-sm"
                    : "bg-card border border-border rounded-2xl rounded-tl-sm dark:border-primary/20"
                  } p-4 md:p-5 shadow-sm dark:shadow-lg dark:shadow-primary/10`}
              >
                <p className="text-sm md:text-base leading-relaxed">{message.content}</p>

                {message.products && message.products.length > 0 && (
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                    {message.products.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-card border border-border rounded-2xl rounded-tl-sm p-4 dark:border-primary/20 dark:shadow-lg dark:shadow-primary/10">
                <div className="flex gap-2">
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                  <div
                    className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                    style={{ animationDelay: "0.4s" }}
                  ></div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Preferences Panel */}
        {Object.keys(preferences).length > 0 && (
          <div className="px-4 md:px-6">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowPreferences(!showPreferences)}
              className="gap-2 mb-4 dark:border-primary/30 dark:hover:bg-primary/10"
            >
              <Settings className="w-4 h-4" />
              {showPreferences ? "Hide" : "View"} Your Preferences ({Object.keys(preferences).length})
            </Button>

            {showPreferences && (
              <Card className="p-4 mb-4 border-accent/50 bg-card/50 dark:border-primary/20 dark:bg-card/30">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                  {Object.entries(preferences).map(([key, value]) => (
                    <div key={key}>
                      <p className="text-xs text-muted-foreground font-medium uppercase">{key}</p>
                      <p className="text-foreground font-medium mt-1 truncate">{value}</p>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>
        )}

        {/* Input Area */}
        <div className="border-t border-border bg-card/50 backdrop-blur-sm p-4 md:p-6 dark:border-primary/10 dark:bg-card/30">
          <div className="flex gap-3">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && !isLoading && handleSend()}
              placeholder={isLoading ? "Thinking..." : "Share more details..."}
              disabled={isLoading}
              className="flex-1 rounded-xl dark:bg-card dark:border-primary/20"
            />
            <Button onClick={handleSend} disabled={isLoading} size="icon" className="rounded-xl">
              <Send className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            💡 Tip: You can refine your preferences anytime during the conversation
          </p>
        </div>
      </div>
    </div>
  )
}
