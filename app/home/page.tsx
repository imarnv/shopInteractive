"use client"

import { useState, useEffect, useRef } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import FooterLight from "@/components/footer-light"
import ProductGrid from "@/components/product-grid"
import { categories } from "@/lib/products"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ControllerSVG } from "@/components/controller-svg"
import { LaptopSVG } from "@/components/laptop-svg"
import { Bot, Cpu, Zap, HardDrive } from "lucide-react"
import { useTheme } from "@/components/theme-provider"

export default function HomePage() {
  const [products, setProducts] = useState<any[]>([])
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [stage, setStage] = useState<"intro" | "hero">("intro")
  const [drawProgress, setDrawProgress] = useState(0)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isLoadingProducts, setIsLoadingProducts] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)

  const { theme } = useTheme()

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products")
      const data = await res.json()
      setProducts(data)
    } catch (err) {
      console.error("Failed to fetch products:", err)
    } finally {
      setIsLoadingProducts(false)
    }
  }

  const filteredProducts =
    selectedCategory === "All" ? products : products.filter((p) => p.category === selectedCategory)

  useEffect(() => {
    setStage("intro")
    setDrawProgress(0)
    const drawTimer = setTimeout(() => setDrawProgress(100), 100)
    const transitionTimer = setTimeout(() => setStage("hero"), 1500)
    return () => {
      clearTimeout(drawTimer)
      clearTimeout(transitionTimer)
    }
  }, [theme])

  const handleMouseMove = (e: React.MouseEvent) => {
    if (stage !== "hero" || !containerRef.current) return
    const { clientX, clientY } = e
    const { innerWidth, innerHeight } = window
    const x = (clientX - innerWidth / 2) / 60
    const y = (clientY - innerHeight / 2) / 60
    setMousePos({ x, y })
  }

  const isLight = theme === "light"

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className={`min-h-screen font-sans overflow-x-hidden transition-colors duration-1000 ${isLight
        ? "bg-white text-zinc-900 selection:bg-zinc-200 selection:text-black"
        : "bg-black text-white selection:bg-pink-500 selection:text-white"
        }`}
    >
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {isLight ? (
          <div className="absolute inset-0 opacity-[0.4] bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:40px_40px]" />
        ) : (
          <>
            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#333_1px,transparent_1px),linear-gradient(to_bottom,#333_1px,transparent_1px)] bg-[size:50px_50px]" />
            <div className="absolute inset-0 opacity-[0.15] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
          </>
        )}
      </div>

      {/* Navigation */}
      <div className={`fixed top-0 left-0 w-full z-50 transition-opacity duration-1000 ${stage === "hero" ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
        <Header />
      </div>

      {/* Hero Section */}
      <section className={`relative min-h-[90vh] flex items-center justify-center overflow-hidden ${isLight ? "pt-24" : ""}`}>
        <div
          className={`absolute z-10 transition-all duration-[1500ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${stage === "intro"
            ? "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 scale-100" 
            : "left-10 top-[80%] -translate-y-1/2 scale-[1] opacity-100" 
            } ${stage === "hero" ? "-translate-x-[20%]" : ""}`}
          style={{
            transform: stage === "hero"
              ? `translateY(calc(-50% + ${mousePos.y * 1.5}px)) translateX(calc(-5% + ${mousePos.x * 1.5}px)) scale(${isLight ? 1.4 : 1.8})`
              : undefined,
            left: stage === "hero" && isLight ? "5%" : undefined 
          }}
        >
          {isLight ? <LaptopSVG drawProgress={drawProgress} active={true} /> : <ControllerSVG drawProgress={drawProgress} glow={stage === "hero"} />}
        </div>

        <div className={`relative z-20 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center transition-all duration-1000 delay-500 ${stage === "hero" ? "opacity-100 translate-x-0" : "opacity-0 translate-x-20 blur-sm"}`}>
          <div className="hidden md:block"></div>
          <div className="flex flex-col items-start space-y-8">
            <div className={isLight ? "inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-black/10 bg-zinc-100" : "inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-pink-500/20 bg-pink-500/5 backdrop-blur-md"}>
              <span className="relative flex h-2 w-2">
                <span className={isLight ? "" : "animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"}></span>
                <span className={`relative inline-flex rounded-full h-2 w-2 ${isLight ? "bg-emerald-500" : "bg-pink-500"}`}></span>
              </span>
              <span className={`text-xs font-bold tracking-[0.2em] uppercase ${isLight ? "text-zinc-600" : "text-pink-400"}`}>
                {isLight ? "Enterprise Ready" : "System Online"}
              </span>
            </div>

            <div className="space-y-2">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tighter">
                {isLight ? "High-Performance" : "Premium"}
                <br />
                <span className={isLight ? "text-zinc-600" : "text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 animate-gradient-x"}>
                  {isLight ? "Computers and" : "Computer"}
                </span>
                <br />
                <span className={isLight ? "text-black" : "text-white"}>{isLight ? "Components" : "Components"}</span>
              </h1>
            </div>

            <p className={`text-lg max-w-lg leading-relaxed ${isLight ? "text-zinc-600 font-medium" : "text-zinc-400"}`}>
              Experience the difference of AI-optimized computing. Engineered for professionals, verified for performance.
            </p>

            <div className="flex flex-wrap gap-4">
              <SpecPill theme={isLight ? 'light' : 'dark'} icon={<Zap size={16} />} label="7400 MB/s" highlight={isLight ? "text-black" : "text-yellow-400"} />
              <SpecPill theme={isLight ? 'light' : 'dark'} icon={<Cpu size={16} />} label="DDR5 Ready" highlight={isLight ? "text-black" : "text-cyan-400"} />
              <SpecPill theme={isLight ? 'light' : 'dark'} icon={<HardDrive size={16} />} label="Ray Tracing" highlight={isLight ? "text-black" : "text-pink-400"} />
            </div>

            <div className="flex flex-col sm:flex-row gap-6 pt-4 w-full sm:w-auto">
              <Link href="/chatbot">
                <button className={`group relative w-full sm:w-auto px-8 py-4 rounded-full font-bold overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-xl ${isLight ? "bg-black text-white" : "text-black"}`}>
                  {!isLight && <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 animate-gradient-xy bg-[length:200%_200%]"></div>}
                  <div className="relative flex items-center justify-center gap-2">
                    <Bot size={20} className="stroke-2" />
                    <span>{isLight ? "Start Configuration" : "AI Shopping Assistant"}</span>
                  </div>
                </button>
              </Link>
              <Button size="lg" variant="outline" className={`w-full sm:w-auto px-8 py-8 rounded-full text-lg font-bold ${isLight ? "border-zinc-200 bg-white text-black hover:border-black" : "border-zinc-800 bg-black/50 text-white hover:bg-white hover:text-black"}`} onClick={() => document.getElementById('product-grid')?.scrollIntoView({ behavior: 'smooth' })}>
                Browse Products
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <div id="product-grid" className={`relative z-10 border-t transition-opacity duration-1000 ${stage === "hero" ? "opacity-100" : "opacity-0"} ${isLight ? "bg-white border-zinc-200" : "bg-black border-zinc-900"}`}>
        <div className={`sticky top-[73px] z-40 backdrop-blur-md border-b py-4 ${isLight ? "bg-white/80 border-zinc-200" : "bg-black/80 border-zinc-900"}`}>
          <div className="container mx-auto px-6 overflow-x-auto no-scrollbar">
            <div className="flex gap-2 min-w-max">
              <span className={`flex items-center text-sm font-bold mr-4 uppercase tracking-wider ${isLight ? "text-zinc-600" : "text-zinc-500"}`}>Filters:</span>
              {categories.map((category) => (
                <button key={category} onClick={() => setSelectedCategory(category)} className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all ${selectedCategory === category ? (isLight ? "bg-black text-white" : "bg-white text-black shadow-lg") : (isLight ? "bg-zinc-100 text-zinc-600 hover:border-zinc-400" : "bg-zinc-900 text-zinc-500 hover:text-zinc-300")}`}>
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        <section className="py-20 container mx-auto px-6">
          <div className="flex items-end gap-4 mb-12">
            <h2 className={`text-4xl md:text-5xl font-black ${isLight ? "text-black" : "text-white"}`}>{selectedCategory}</h2>
            <span className={`text-xl font-medium pb-1 ${isLight ? "text-zinc-500" : "text-zinc-600"}`}>Collection</span>
          </div>

          {isLoadingProducts ? (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-4 border-zinc-200 border-t-zinc-900 rounded-full animate-spin"></div>
            </div>
          ) : (
            filteredProducts.length > 0 ? <ProductGrid products={filteredProducts} /> : (
              <div className={`h-64 flex flex-col items-center justify-center border border-dashed rounded-2xl ${isLight ? "border-zinc-300 bg-zinc-50" : "border-zinc-800 bg-zinc-900/20"}`}>
                <p className={`font-mono ${isLight ? "text-zinc-400" : "text-zinc-500"}`}>No components found.</p>
              </div>
            )
          )}
        </section>

        {isLight ? <FooterLight /> : <Footer />}
      </div>
    </div>
  )
}

function SpecPill({ theme, icon, label, highlight }: { theme: 'light' | 'dark', icon: React.ReactNode, label: string, highlight: string }) {
  return (
    <div className={`flex items-center gap-3 px-4 py-2 rounded-lg border ${theme === 'light' ? "bg-zinc-50 border-zinc-200" : "bg-zinc-900/40 border-zinc-800/60"}`}>
      <span className={`${highlight}`}>{icon}</span>
      <span className={`text-sm font-bold ${theme === 'light' ? "text-zinc-700" : "text-zinc-300"}`}>{label}</span>
    </div>
  )
}