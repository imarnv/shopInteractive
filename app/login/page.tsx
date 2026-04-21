"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import LoginForm from "@/components/login-form"
import SignupForm from "@/components/signup-form"
import { Sparkles, Cpu, ShieldCheck } from "lucide-react"
import Link from "next/link"

export default function LoginPage() {
  const [isSignup, setIsSignup] = useState(false)

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top Left Glow */}
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-purple-900/20 rounded-full blur-[100px] animate-pulse-slow"></div>
        {/* Bottom Right Glow */}
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-cyan-900/20 rounded-full blur-[100px] animate-pulse-slow [animation-delay:2s]"></div>

        {/* Subtle Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-5"></div>

        {/* Floating Particles/Orbs (CSS only) */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-500 rounded-full blur-sm animate-float"></div>
        <div className="absolute bottom-1/3 right-1/3 w-2 h-2 bg-purple-500 rounded-full blur-sm animate-float [animation-delay:1.5s]"></div>
      </div>

      <div className="relative z-10 w-full max-w-md animate-fade-in-up">
        {/* Branding Header */}
        <div className="text-center mb-8 space-y-2">
          <div className="flex items-center justify-center gap-3 mb-2 translate-y-2">
            <div className="relative">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 blur opacity-40 animate-pulse"></div>
              <div className="relative bg-zinc-900 p-2 rounded-xl border border-zinc-800">
                <Cpu className="w-8 h-8 text-cyan-400" />
              </div>
            </div>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
            Mittal Computers
          </h1>
          <p className="text-zinc-500 font-medium">Powering Your Digital Dreams</p>
        </div>

        {/* Form Card */}
        <div className="relative group">
          {/* Card Glow Effect */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500/30 to-purple-600/30 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>

          <Card className="relative backdrop-blur-xl bg-zinc-900/80 border-zinc-800/50 shadow-2xl p-0 overflow-hidden">
            {!isSignup ? (
              <>
                <div className="bg-gradient-to-r from-zinc-900/50 to-black/50 p-6 pb-2">
                  <h2 className="text-xl font-bold text-white mb-1">Welcome Back</h2>
                  <p className="text-sm text-zinc-400">Sign in to access your configuration</p>
                </div>
                <div className="p-1">
                  <LoginForm />
                </div>
                <div className="px-6 pb-6 pt-2 text-center border-t border-zinc-800/50">
                  <p className="text-sm text-zinc-500 mb-2">New to the family?</p>
                  <Button
                    variant="outline"
                    className="w-full border-zinc-700 bg-transparent hover:bg-zinc-800 text-zinc-300 hover:text-white transition-all"
                    onClick={() => setIsSignup(true)}
                  >
                    Create Account
                  </Button>
                </div>
              </>
            ) : (
              <>
                <div className="bg-gradient-to-r from-zinc-900/50 to-black/50 p-6 pb-2">
                  <h2 className="text-xl font-bold text-white mb-1">Join the Elite</h2>
                  <p className="text-sm text-zinc-400">Start building your dream setup today</p>
                </div>
                <div className="p-1">
                  <SignupForm />
                </div>
                <div className="px-6 pb-6 pt-2 text-center border-t border-zinc-800/50">
                  <p className="text-sm text-zinc-500 mb-2">Already have an account?</p>
                  <Button
                    variant="outline"
                    className="w-full border-zinc-700 bg-transparent hover:bg-zinc-800 text-zinc-300 hover:text-white transition-all"
                    onClick={() => setIsSignup(false)}
                  >
                    Sign In
                  </Button>
                </div>
              </>
            )}
          </Card>
        </div>

        {/* Admin Switcher */}
        <div className="mt-6 flex justify-center">
          <Link href="/admin/login">
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-zinc-600 hover:text-cyan-400 gap-2 font-bold transition-all border border-transparent hover:border-zinc-800 rounded-xl"
            >
              <ShieldCheck size={16} />
              Admin Portal
            </Button>
          </Link>
        </div>

        {/* Footer note */}
        <div className="mt-8 flex justify-center gap-4 text-xs text-zinc-600">
          <a href="#" className="hover:text-zinc-400 transition-colors">Privacy Policy</a>
          <span>•</span>
          <a href="#" className="hover:text-zinc-400 transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  )
}
