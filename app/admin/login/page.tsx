"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Shield, Lock, Mail, ArrowRight, ChevronLeft, Cpu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { useAuth } from "@/lib/auth-context"
import Link from "next/link"

export default function AdminLoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const { login } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      await login(email, password)
    } catch (err: any) {
      setError(err.message || "Invalid credentials")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Premium Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-100/50 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/4 animate-pulse-slow"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-[450px] relative z-10"
      >
        {/* Back to Site */}
        <div className="flex justify-between items-center mb-8">
          <Link href="/home" className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-black transition-colors group">
            <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to Site
          </Link>
          <Link href="/login" className="text-xs font-black text-blue-500 hover:text-blue-600 uppercase tracking-widest border-b border-blue-500/0 hover:border-blue-500 transition-all">
            Customer Login
          </Link>
        </div>

        <Card className="p-8 border-none shadow-[0_20px_50px_rgba(0,0,0,0.08)] bg-white/80 backdrop-blur-2xl rounded-[32px] overflow-hidden relative">
          {/* Subtle top glow */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"></div>

          <div className="mb-10 text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-16 h-16 bg-zinc-900 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl relative group"
            >
              <div className="absolute inset-0 bg-blue-500 rounded-2xl blur-lg opacity-0 group-hover:opacity-20 transition-opacity"></div>
              <Shield className="w-8 h-8 text-white relative z-10" />
            </motion.div>
            
            <h1 className="text-3xl font-black tracking-tight text-zinc-900 mb-2">Admin Terminal</h1>
            <p className="text-zinc-500 font-medium">Verification required to access dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="relative group">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-zinc-400 group-focus-within:text-blue-500 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <Input
                  type="email"
                  placeholder="Admin Email"
                  className="pl-12 h-14 bg-zinc-50 border-zinc-100 rounded-2xl focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium text-zinc-900 placeholder:text-zinc-400"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="relative group">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-zinc-400 group-focus-within:text-blue-500 transition-colors">
                  <Lock className="w-5 h-5" />
                </div>
                <Input
                  type="password"
                  placeholder="Access Credentials"
                  className="pl-12 h-14 bg-zinc-50 border-zinc-100 rounded-2xl focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium text-zinc-900 placeholder:text-zinc-400"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-red-50 text-red-500 text-sm font-bold p-4 rounded-2xl border border-red-100 flex items-center gap-3"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-red-400"></div>
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <Button
              disabled={isLoading}
              className="w-full h-14 bg-zinc-900 hover:bg-black text-white rounded-2xl font-bold text-lg transition-all active:scale-[0.98] relative overflow-hidden group shadow-xl hover:shadow-2xl"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Authenticating...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  <span>Enter Dashboard</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </Button>
          </form>

          <div className="mt-10 pt-8 border-t border-zinc-100 flex items-center justify-center gap-6">
            <div className="flex items-center gap-2 text-xs font-bold text-zinc-400 uppercase tracking-widest">
              <Cpu className="w-3.3 h-3.3" />
              Secure Environment
            </div>
          </div>
        </Card>

        {/* Footer info */}
        <p className="text-center mt-8 text-zinc-400 text-xs font-medium">
          Mittal Computers Management Console v2.0
          <br />
          Highly secure access. All attempts are logged.
        </p>
      </motion.div>
    </div>
  )
}
