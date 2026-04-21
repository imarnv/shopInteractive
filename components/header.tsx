"use client"

import { useAuth } from "@/lib/auth-context"
import { useCart } from "@/lib/cart-context"
import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ShoppingCart, LogOut, Moon, Sun, Cpu, Search } from "lucide-react"
import { useState, useEffect, useRef } from "react"
import { usePathname, useRouter } from "next/navigation"

export default function Header() {
  const { user, logout } = useAuth()
  const { items } = useCart()
  const { theme, toggleTheme } = useTheme()
  const pathname = usePathname()
  const router = useRouter()
  const isCartPage = pathname === "/cart"
  
  const [scrolled, setScrolled] = useState(isCartPage) // Start shrunk on cart page
  const [cartClicked, setCartClicked] = useState(false)
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const isInitialMount = useRef(true)

  // Set shrunk state immediately if on cart page
  useEffect(() => {
    if (isCartPage) {
      setScrolled(true)
    }
  }, [isCartPage])

  // Smooth scroll effect with immediate shrinking
  useEffect(() => {
    const handleScroll = () => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current)
      }
      
      const isScrolled = window.scrollY > 10 // Lower threshold for faster response
      
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled)
      }
    }
    
    // Initial check
    handleScroll()
    
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current)
      }
    }
  }, [scrolled])

  // Handle cart click with smooth navigation
  const handleCartClick = (e: React.MouseEvent) => {
    e.preventDefault()
    
    // Only animate if not already on cart page
    if (!isCartPage) {
      setCartClicked(true)
      
      // Smooth navigation after short animation
      setTimeout(() => {
        router.push("/cart")
        // Reset animation after navigation
        setTimeout(() => setCartClicked(false), 100)
      }, 200) // Reduced from 300ms for faster feel
    } else {
      // Already on cart page, just scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  // Determine if header should be shrunk
  const shouldShrink = scrolled || cartClicked || isCartPage

  return (
    <header className="fixed top-4 left-0 right-0 z-50 flex justify-center pointer-events-none">
      <div
        className={`
          pointer-events-auto
          mx-4 px-5 py-2.5
          rounded-full 
          flex items-center gap-6
          transition-all duration-500 ease-[cubic-bezier(0.2, 0.8, 0.2, 1)]
          ${shouldShrink
            ? "bg-black/30 backdrop-blur-xl border border-white/5 shadow-lg shadow-black/40 w-auto scale-95"
            : "bg-black/15 backdrop-blur-lg border border-white/5 shadow-md shadow-black/30 w-full max-w-5xl justify-between scale-100"
          }
          ${cartClicked ? "scale-90 bg-black/40" : ""}
        `}
      >
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className={`
            relative flex items-center justify-center rounded-xl bg-gradient-to-br from-zinc-800/90 to-black/90 border border-white/5 overflow-hidden 
            transition-all duration-500 ease-[cubic-bezier(0.2, 0.8, 0.2, 1)]
            ${shouldShrink ? "w-8 h-8" : "w-10 h-10"}
          `}>
            <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <Cpu className={`
              text-white relative z-10 transition-all duration-300
              ${shouldShrink ? "w-3.5 h-3.5" : "w-4.5 h-4.5"}
              group-hover:rotate-12
            `} />
          </div>

          <div className={`
            flex flex-col overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.2, 0.8, 0.2, 1)]
            ${shouldShrink ? "w-0 opacity-0 ml-0" : "w-auto opacity-100 ml-1.5"}
          `}>
            <span className="font-bold text-white tracking-tight text-sm leading-none">MITTAL</span>
            <span className="text-[10px] text-zinc-500 font-mono tracking-widest leading-none">COMPUTERS</span>
          </div>
        </Link>

        {/* Navigation */}
        <nav className={`
          flex items-center bg-zinc-900/30 backdrop-blur-md rounded-full px-1 py-0.5 border border-white/5
          transition-all duration-500 ease-[cubic-bezier(0.2, 0.8, 0.2, 1)]
          ${shouldShrink ? "scale-95 opacity-90" : "scale-100 opacity-100"}
        `}>
          <NavLink href="/home">Home</NavLink>
          {user?.role === "admin" && <NavLink href="/admin/dashboard">Dashboard</NavLink>}
          <NavLink href="/chatbot">AI Build</NavLink>
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {/* Search */}
          <button className={`
            rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/5 
            transition-all duration-300
            ${shouldShrink ? "w-8 h-8" : "w-9 h-9"}
          `}>
            <Search size={shouldShrink ? 16 : 17} />
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className={`
              rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/5 
              transition-all duration-300
              ${shouldShrink ? "w-8 h-8" : "w-9 h-9"}
            `}
          >
            {theme === "dark" ? (
              <Sun size={shouldShrink ? 16 : 17} className="transition-transform duration-300 hover:rotate-90" />
            ) : (
              <Moon size={shouldShrink ? 16 : 17} className="transition-transform duration-300 hover:-rotate-90" />
            )}
          </button>

          {/* Separator */}
          <div className={`
            h-5 w-px bg-white/10 transition-all duration-500
            ${shouldShrink ? "h-4 opacity-50" : ""}
          `} />

          {/* Cart */}
          <Link 
            href="/cart" 
            onClick={handleCartClick}
            className="group relative"
          >
            <div className={`
              flex items-center justify-center rounded-full transition-all duration-300 ease-out
              ${items.length > 0
                ? "bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                : "text-zinc-400 hover:text-white hover:bg-white/5"
              }
              ${shouldShrink ? "w-8 h-8" : "w-9 h-9"}
              ${cartClicked && !isCartPage ? "scale-110 bg-gradient-to-r from-pink-500/90 to-purple-500/90 !text-white !shadow-[0_0_25px_rgba(236,72,153,0.5)]" : ""}
            `}>
              <ShoppingCart className={`
                transition-all duration-200
                ${items.length > 0 ? "fill-current" : ""}
                ${shouldShrink ? "w-3.5 h-3.5" : "w-4 h-4"}
                ${cartClicked && !isCartPage ? "scale-115" : "group-hover:-rotate-12"}
              `} />

              {items.length > 0 && (
                <span className={`
                  absolute -top-0.5 -right-0.5 flex pointer-events-none
                  ${cartClicked ? "scale-110" : ""}
                `}>
                  <span className={`
                    relative inline-flex rounded-full bg-pink-500 border border-black 
                    items-center justify-center text-[8px] font-bold text-white
                    transition-all duration-200
                    ${shouldShrink ? "h-3 w-3" : "h-3.5 w-3.5"}
                    ${cartClicked && !isCartPage ? "bg-white text-pink-500 border-pink-500 shadow-[0_0_8px_rgba(236,72,153,0.6)]" : ""}
                  `}>
                    {items.length}
                  </span>
                </span>
              )}
            </div>
          </Link>

          {/* Logout */}
          {user && (
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => logout()} 
              className={`
                rounded-full hover:bg-red-500/10 hover:text-red-500
                transition-all duration-300
                ${shouldShrink ? "w-8 h-8" : "w-9 h-9"}
              `}
            >
              <LogOut size={shouldShrink ? 16 : 17} />
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname()
  const isActive = pathname === href
  
  return (
    <Link
      href={href}
      className={`
        relative px-4 py-1.5 text-xs font-medium transition-all duration-300
        ${isActive 
          ? "text-white" 
          : "text-zinc-400 hover:text-white"
        }
        hover:scale-105
      `}
    >
      {children}
      {isActive && (
        <span className={`
          absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full 
          bg-gradient-to-r from-pink-500 to-cyan-500 
          shadow-[0_0_6px_rgba(236,72,153,0.6)]
        `} />
      )}
    </Link>
  )
}