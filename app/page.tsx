"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import LoginPage from "./login/page"
import HomePage from "./home/page"

export default function Home() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin mx-auto mb-2"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  return user ? <HomePage /> : <LoginPage />
}
