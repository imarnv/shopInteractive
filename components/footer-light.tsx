"use client"

import Link from "next/link"
import { Linkedin, Twitter, Github, Instagram } from "lucide-react"

export default function FooterLight() {
    return (
        <footer className="relative bg-white text-zinc-900 pt-20 overflow-hidden border-t border-zinc-200">
            {/* Subtle Grid Texture for Professional Look */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.4] bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:30px_30px]"></div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Top Section: CTA and Branding Text */}
                <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-32">
                    <div className="max-w-2xl">
                        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[0.9] text-zinc-800">
                            Let&apos;s <span className="text-zinc-500 font-serif italic">build</span> <br />
                            incredible <br />
                            <span className="text-black">machines together.</span>
                        </h2>
                    </div>

                    <div className="flex flex-col gap-8 md:text-right">
                        <div className="space-y-4">
                            <a href="mailto:contact@mittalcomputers.com" className="text-xl md:text-2xl text-zinc-600 hover:text-black transition-colors font-medium">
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
                            <Link href="/" className="hover:text-black transition-colors">
                                Home
                            </Link>
                            <Link href="/shop" className="hover:text-black transition-colors">
                                Components
                            </Link>
                            <Link href="/about" className="hover:text-black transition-colors">
                                About
                            </Link>
                            <Link href="/contact" className="hover:text-black transition-colors">
                                Contact
                            </Link>
                        </nav>
                    </div>
                </div>

                {/* Middle Section: Location & Copyright */}
                <div className="flex flex-col md:flex-row justify-between items-end border-t border-zinc-200 py-8 text-sm text-zinc-500">
                    <div>
                        <p>
                            Based in <span className="text-zinc-900 font-bold">New Delhi, India</span>
                        </p>
                        <p>Operating Worldwide</p>
                    </div>
                    <p className="mt-4 md:mt-0">© 2026 Mittal Computers. All rights reserved.</p>
                </div>
            </div>

            {/* Massive Bottom Text */}
            <div className="w-full overflow-hidden select-none pointer-events-none leading-none">
                <h1 className="text-[12vw] md:text-[18vw] font-black text-center whitespace-nowrap text-zinc-100 tracking-tighter translate-y-[20%]">
                    Mittal Computers
                </h1>
            </div>
        </footer>
    )
}

function SocialIcon({ icon, href }: { icon: React.ReactNode; href: string }) {
    return (
        <a
            href={href}
            className="w-10 h-10 rounded-full border border-zinc-300 flex items-center justify-center text-zinc-500 hover:bg-black hover:text-white hover:border-black transition-all"
        >
            {icon}
        </a>
    )
}
