"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import { ShoppingCart, LogOut, Bot, ShoppingBag } from "lucide-react"

export default function MittalLandingPage() {
  const [stage, setStage] = useState<"intro" | "hero">("intro")
  // Drawing animation state
  const [drawProgress, setDrawProgress] = useState(0)

  useEffect(() => {
    // Sequence:
    // 1. Start drawing immediately.
    // 2. After drawing completes (e.g. 1.5s), wait a beat.
    // 3. Zoom out to hero state.

    const drawTimer = setTimeout(() => {
      setDrawProgress(100)
    }, 100) // Start slightly after mount

    const transitionTimer = setTimeout(() => {
      setStage("hero")
    }, 2500) // Allow time for draw + pause

    return () => {
      clearTimeout(drawTimer)
      clearTimeout(transitionTimer)
    }
  }, [])

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden font-sans selection:bg-pink-500 selection:text-white">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Subtle grid */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "50px 50px"
          }} 
        />
        {/* Particle noise / dust (simulated with grain image or simple noise) */}
        <div className="absolute inset-0 opacity-[0.15] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
      </div>

      {/* Navigation - Fades in content is ready */}
      <nav 
        className={`fixed top-0 left-0 w-full z-40 px-8 py-6 flex justify-between items-center transition-opacity duration-1000 ${
          stage === "hero" ? "opacity-100 delay-500" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-center gap-2">
           {/* Logo Icon */}
           <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-500 to-cyan-500 flex items-center justify-center">
              <span className="font-bold text-black text-xs">M</span>
           </div>
           <span className="font-bold tracking-wider text-xl">Mittal Computers</span>
        </div>
        
        <div className="flex items-center gap-8">
           <NavLink href="#" icon={<ShoppingBag size={18} />} label="Shop" />
           <NavLink href="#" icon={<Bot size={18} />} label="AI Assistant" />
           <NavLink href="#" icon={<ShoppingCart size={18} />} label="Cart" />
           <button className="text-zinc-400 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium">
             <LogOut size={18} />
             <span>Logout</span>
           </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="relative z-10 w-full h-screen flex flex-col justify-center items-center">
        
        {/* Controller Visual Anchor */}
        <div 
          className={`relative transition-all duration-1000 ease-[cubic-bezier(0.76,0,0.24,1)] ${
             stage === "intro" 
               ? "scale-150 translate-x-0 translate-y-0" 
               : "scale-100 -translate-x-[30vw] -translate-y-[10vh] opacity-80"
          }`}
        >
          <ControllerSVG drawProgress={drawProgress} glow={stage === "hero"} />
        </div>

        {/* Hero Text Content */}
        <div 
          className={`absolute left-[50%] md:left-[45%] top-1/2 -translate-y-1/2 max-w-2xl transition-all duration-1000 delay-300 ${
            stage === "hero" 
              ? "opacity-100 translate-x-0 blur-0" 
              : "opacity-0 translate-x-20 blur-sm pointer-events-none"
          }`}
        >
          <div className="space-y-6">
            <div className="inline-block px-3 py-1 rounded-full border border-pink-500/30 bg-pink-500/10 text-pink-400 text-xs font-bold tracking-widest uppercase mb-2">
              Next Gen Gaming
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight">
              Premium Computer <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F472B6] via-[#A855F7] to-[#22D3EE]">
                Components
              </span>
            </h1>

            <p className="text-lg text-zinc-400 max-w-lg leading-relaxed">
              Shop the latest CPUs, GPUs, RAM, and SSDs. Experience ultra-low latency and high fidelity with our curated hardware selection. 
            </p>

            <div className="flex items-center gap-4 pt-4">
              {/* Primary Gradient Button */}
              <button className="group relative px-8 py-3 rounded-full font-bold text-black overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(236,72,153,0.4)] hover:shadow-[0_0_40px_rgba(34,211,238,0.6)]">
                <div className="absolute inset-0 bg-gradient-to-r from-[#F472B6] via-[#d946ef] to-[#22D3EE] animate-gradient-xy transition-transform duration-500"></div>
                <div className="relative flex items-center gap-2">
                  <Bot size={20} className="stroke-2" />
                  <span>AI Shopping Assistant</span>
                </div>
              </button>

              {/* Secondary Outline Button */}
              <button className="px-8 py-3 rounded-full font-medium text-white border border-zinc-700 hover:border-white hover:bg-white/5 transition-all">
                Browse Products
              </button>
            </div>
          </div>
        </div>

      </main>
    </div>
  )
}

function NavLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link 
      href={href} 
      className="group flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors"
    >
      <span className="group-hover:text-[#22D3EE] transition-colors duration-300 drop-shadow-[0_0_5px_rgba(34,211,238,0.8)] opacity-0 group-hover:opacity-100 -ml-4 translate-x-2 group-hover:translate-x-0 transition-all">
        •
      </span>
      <span className="group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all">
        {label}
      </span>
    </Link>
  )
}

function ControllerSVG({ drawProgress, glow }: { drawProgress: number; glow: boolean }) {
  // A simplified game controller path
  // M = Move to, C = Curve to, L = Line to
  // Outline of a generic gamepad geometry
  
  // Total length is rough estimate for dasharray; user can tweak if needed.
  const pathLength = 1500; 

  return (
    <div className={`relative w-64 h-64 md:w-96 md:h-96 flex items-center justify-center transition-all duration-1000 ${glow ? 'opacity-100' : 'opacity-100'}`}>
       {/* Glow Filter Defs */}
       <svg className="absolute w-full h-full overflow-visible">
          <defs>
             <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
               <feGaussianBlur stdDeviation="4" result="coloredBlur" />
               <feMerge>
                 <feMergeNode in="coloredBlur" />
                 <feMergeNode in="SourceGraphic" />
               </feMerge>
             </filter>
             <linearGradient id="controllerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F472B6" />
                <stop offset="50%" stopColor="#A855F7" />
                <stop offset="100%" stopColor="#22D3EE" />
             </linearGradient>
          </defs>

          {/* The Outline Path */}
          <path
            d="M 80 140 
               C 80 100, 120 80, 160 80 
               L 240 80 
               C 280 80, 320 100, 320 140 
               L 320 220 
               C 320 260, 280 280, 240 280 
               L 160 280 
               C 120 280, 80 260, 80 220 
               Z
               M 110 160 L 140 160 M 125 145 L 125 175
               M 260 160 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0
               M 280 140 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0
               M 240 140 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0
               M 260 120 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0
               "
            fill="none"
            stroke={glow ? "url(#controllerGradient)" : "white"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={pathLength}
            strokeDashoffset={pathLength - (pathLength * drawProgress) / 100}
            className={`transition-all duration-[2000ms] ease-in-out ${glow ? 'filter drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]' : ''}`}
            // We use standard CSS transition for the offset if we were manipulating style directly, 
            // but react update works too. for smoother anim, CSS variable is better but this is fine for now.
            style={{
                transition: "stroke-dashoffset 2s ease-out, stroke 1s ease"
            }}
          />
          
          {/* Animated "Light" traveling the path (optional advanced effect) */}
          {glow && (
             <circle r="3" fill="#fff" className="animate-trace-path">
                <animateMotion 
                   dur="4s" 
                   repeatCount="indefinite"
                   path="M 80 140 C 80 100, 120 80, 160 80 L 240 80 C 280 80, 320 100, 320 140 L 320 220 C 320 260, 280 280, 240 280 L 160 280 C 120 280, 80 260, 80 220 Z"
                />
             </circle>
          )}
       </svg>
    </div>
  )
}
