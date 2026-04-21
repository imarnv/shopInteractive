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
import { LaptopBackgroundLight } from "@/components/laptop-background-light"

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

export default function ShoppingAssistantLight() {
    const { submitUserLead } = useAuth()
    // Initial message for Light Theme
    const [messages, setMessages] = useState<Message[]>([
        {
            id: "1",
            type: "assistant",
            content: "Welcome to Mittal Computers Enterprise Assistant. I'm here to help you configure the optimal workstation specifications.",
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
        if (messages.length === 1 && messages[0].step === "intro") {
            const timer = setTimeout(() => {
                setMessages((prev) => {
                    if (prev.some((m) => m.step === CHAT_STEPS[0])) return prev

                    const initialQuestion: Message = {
                        id: "budget-question",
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
                    "Excellent choice. I have analyzed your requirements and selected these high-performance components for your build."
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
        <div className="flex flex-col h-screen bg-white relative overflow-hidden font-sans pt-32">
            {/* Background Ambience - Light Theme */}
            <div className="absolute inset-0 pointer-events-none z-0">
                <div className="absolute inset-0 opacity-[0.3] bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:40px_40px]" />

                {/* Central Visual: Gray Laptop with Gear */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-50">
                    <div className="scale-125">
                        <LaptopBackgroundLight />
                    </div>
                </div>
            </div>

            <div className="relative z-10 flex flex-col h-full">
                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto space-y-8 p-6 md:p-10 pb-4 scrollbar-hide">
                    {messages.map((message) => (
                        <div
                            key={message.id}
                            className={`flex ${message.type === "user" ? "justify-end" : "justify-start"} animate-fade-in-up`}
                        >
                            <div
                                className={`max-w-xl relative ${message.type === "user"
                                    ? "bg-black text-white rounded-2xl rounded-tr-none px-6 py-4 shadow-xl"
                                    : "bg-white border border-zinc-200 text-zinc-800 rounded-2xl rounded-tl-none px-6 py-4 shadow-sm"
                                    }`}
                            >
                                {message.type === "assistant" && (
                                    <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2 block">
                                        Enterprise Assistant
                                    </span>
                                )}
                                <p className="text-base md:text-lg leading-relaxed font-medium">{message.content}</p>

                                {message.productIds && message.productIds.length > 0 && (
                                    <div className="mt-6 grid grid-cols-1 gap-4 w-full max-w-md">
                                        {message.productIds.map((productId) => {
                                            const product = products.find((p: any) => p.id === productId)
                                            // ChatProductCard has been updated to handle theming automatically
                                            return product ? <ChatProductCard key={productId} product={product} /> : null
                                        })}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}

                    {isLoading && (
                        <div className="flex justify-start animate-fade-in-up">
                            <div className="bg-white border border-zinc-200 rounded-2xl rounded-tl-none px-6 py-4 shadow-sm">
                                <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2 block">
                                    Enterprise Assistant
                                </span>
                                <div className="flex gap-2">
                                    <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" />
                                    <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce [animation-delay:0.15s]" />
                                    <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce [animation-delay:0.3s]" />
                                </div>
                            </div>
                        </div>
                    )}

                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="w-full bg-white/90 backdrop-blur-xl border-t border-zinc-200 p-6 md:p-10 z-20">
                    <div className="max-w-4xl mx-auto">
                        {/* Smart Suggestions */}
                        {!isLoading && !recommendationsShown && currentStep < CHAT_STEPS.length && (
                            <div className="flex flex-wrap gap-2 mb-4 animate-fade-in-up">
                                {STEP_SUGGESTIONS[CHAT_STEPS[currentStep]]?.map((suggestion) => (
                                    <button
                                        key={suggestion}
                                        onClick={() => handleSend(suggestion)}
                                        className="px-4 py-2 rounded-full border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 text-zinc-600 text-sm transition-all hover:scale-105 active:scale-95 shadow-sm font-medium"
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
                                placeholder={isLoading ? "Processing..." : "Type your response..."}
                                disabled={isLoading}
                                className="flex-1 h-14 rounded-full bg-zinc-50 border-zinc-300 text-zinc-900 placeholder:text-zinc-400 focus:ring-2 focus:ring-black text-lg px-6"
                            />
                            <Button
                                onClick={() => handleSend()}
                                disabled={isLoading}
                                size="icon"
                                className="h-14 w-14 rounded-full bg-black hover:bg-zinc-800 text-white shadow-lg transition-all"
                            >
                                <Send className="w-5 h-5" />
                            </Button>
                        </div>

                        <div className="mt-4 flex justify-between items-center text-xs text-zinc-500 font-medium">
                            <p>Press Enter to send</p>
                            {Object.keys(preferences).length > 0 && (
                                <button
                                    onClick={() => setShowPreferences(!showPreferences)}
                                    className="hover:text-black transition-colors flex items-center gap-1"
                                >
                                    <Settings size={14} />
                                    {showPreferences ? "Hide" : "Show"} Preferences
                                </button>
                            )}
                        </div>

                        {showPreferences && Object.keys(preferences).length > 0 && (
                            <div className="mt-4 animate-fade-in">
                                <Card className="p-5 bg-zinc-50 border-zinc-200 rounded-2xl shadow-sm">
                                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                                        {Object.entries(preferences).map(([key, value]) => (
                                            <div key={key}>
                                                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">{key}</p>
                                                <p className="text-zinc-900 font-bold mt-1 truncate">{value}</p>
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
