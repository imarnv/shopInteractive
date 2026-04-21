"use client"

import { useAuth } from "@/lib/auth-context"
import ShoppingAssistant from "@/components/shopping-assistant"
import ShoppingAssistantLight from "@/components/shopping-assistant-light"
import { useTheme } from "@/components/theme-provider"
import Header from "@/components/header"

export default function ChatbotPage() {
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      {/* Main Content */}
      <main className="flex-1">
        <ChatbotContent />
      </main>
    </div>
  )
}

function ChatbotContent() {
  const { theme } = useTheme()
  const isLight = theme === "light"
  return isLight ? <ShoppingAssistantLight /> : <ShoppingAssistant />
}
