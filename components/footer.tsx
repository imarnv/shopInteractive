"use client"

import Link from "next/link"
import { Linkedin, Twitter, Github, Instagram } from "lucide-react"

export default function Footer() {
  return (
    <footer className="relative bg-black text-white pt-20 overflow-hidden">
      {/* Grainy Noise Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.1]" style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }}></div>

      <div className="container mx-auto px-6 relative z-10">

        {/* Top Section: CTA and Branding Text */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-32">

          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[0.9] text-zinc-300">
              Let&apos;s <span className="text-zinc-500 font-serif italic">build</span> <br />
              incredible  <br />
              <span className="text-white">machines together.</span>
            </h2>
          </div>

          <div className="flex flex-col gap-8 md:text-right">
            <div className="space-y-4">
              <a href="mailto:contact@mittalcomputers.com" className="text-xl md:text-2xl text-zinc-400 hover:text-white transition-colors">
                contact@mittalcomputers.com
              </a>
              <div className="flex gap-4 md:justify-end">
                <SocialIcon icon={<Linkedin size={20} />} href="#" />
                <SocialIcon icon={<Github size={20} />} href="#" />
                <SocialIcon icon={<Twitter size={20} />} href="#" />
                <SocialIcon icon={<Instagram size={20} />} href="#" />
              </div>
            </div>

            <nav className="flex flex-col md:flex-row gap-6 md:gap-8 text-zinc-500 font-medium">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <Link href="/shop" className="hover:text-white transition-colors">Components</Link>
              <Link href="/about" className="hover:text-white transition-colors">About</Link>
              <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
            </nav>
          </div>
        </div>

        {/* Middle Section: Location & Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-end border-t border-zinc-900 py-8 text-sm text-zinc-600">
          <div>
            <p>Based in <span className="text-zinc-400 font-bold">New Delhi, India</span></p>
            <p>Operating Worldwide</p>
          </div>
          <p className="mt-4 md:mt-0">© 2026 Mittal Computers. All rights reserved.</p>
        </div>

      </div>

      {/* Massive Bottom Text */}
      <div className="w-full overflow-hidden select-none pointer-events-none leading-none">
        <h1 className="text-[12vw] md:text-[18vw] font-black text-center whitespace-nowrap text-zinc-900/50 tracking-tighter translate-y-[20%]">
          Mittal Computers
        </h1>
      </div>
    </footer>
  )
}

function SocialIcon({ icon, href }: { icon: React.ReactNode, href: string }) {
  return (
    <a href={href} className="w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-400 hover:bg-white hover:text-black hover:border-white transition-all">
      {icon}
    </a>
  )
}
