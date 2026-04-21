"use client"

import type React from "react"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"

export default function SignupForm() {
  const { signup } = useAuth()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    company: "",
    isStudent: false,
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [marketingConsent, setMarketingConsent] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.currentTarget
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      if (!formData.name || !formData.email || !formData.password) {
        setError("Please fill in all required fields")
        return
      }
      await signup(formData)
    } catch (err: any) {
      setError(err.message || "Signup failed. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-bold text-zinc-400 mb-2 uppercase tracking-widest">
          Full Name
        </label>
        <Input
          id="name"
          name="name"
          placeholder="John Doe"
          value={formData.name}
          onChange={handleChange}
          disabled={isLoading}
          className="w-full h-12 bg-white/5 border-zinc-800 text-white placeholder:text-zinc-600 focus:border-cyan-500/50 transition-all rounded-xl"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-bold text-zinc-400 mb-2 uppercase tracking-widest">
          Email
        </label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="your@email.com"
          value={formData.email}
          onChange={handleChange}
          disabled={isLoading}
          className="w-full h-12 bg-white/5 border-zinc-800 text-white placeholder:text-zinc-600 focus:border-cyan-500/50 transition-all rounded-xl"
        />
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-bold text-zinc-400 mb-2 uppercase tracking-widest">
          Password
        </label>
        <Input
          id="password"
          name="password"
          type="password"
          placeholder="••••••••"
          value={formData.password}
          onChange={handleChange}
          disabled={isLoading}
          className="w-full h-12 bg-white/5 border-zinc-800 text-white placeholder:text-zinc-600 focus:border-cyan-500/50 transition-all rounded-xl"
        />
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-bold text-zinc-400 mb-2 uppercase tracking-widest">
          Phone (optional)
        </label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          placeholder="+1 (555) 000-0000"
          value={formData.phone}
          onChange={handleChange}
          disabled={isLoading}
          className="w-full h-12 bg-white/5 border-zinc-800 text-white placeholder:text-zinc-600 focus:border-cyan-500/50 transition-all rounded-xl"
        />
      </div>

      <div>
        <label htmlFor="company" className="block text-sm font-bold text-zinc-400 mb-2 uppercase tracking-widest">
          Company / School
        </label>
        <Input
          id="company"
          name="company"
          placeholder="Your company or school"
          value={formData.company}
          onChange={handleChange}
          disabled={isLoading}
          className="w-full h-12 bg-white/5 border-zinc-800 text-white placeholder:text-zinc-600 focus:border-cyan-500/50 transition-all rounded-xl"
        />
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="isStudent"
          name="isStudent"
          checked={formData.isStudent}
          onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, isStudent: checked as boolean }))}
        />
        <label htmlFor="isStudent" className="text-sm font-medium cursor-pointer">
          I am a student
        </label>
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="marketing"
          checked={marketingConsent}
          onCheckedChange={(checked) => setMarketingConsent(checked as boolean)}
        />
        <label htmlFor="marketing" className="text-xs text-muted-foreground cursor-pointer">
          I agree to receive marketing communications
        </label>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <Button type="submit" disabled={isLoading} className="w-full">
        {isLoading ? "Creating account..." : "Create account"}
      </Button>
    </form>
  )
}
