"use client"

import React from "react"

export function FilledController({ glow }: { glow?: boolean }) {
    return (
        <div className={`relative w-64 h-64 md:w-96 md:h-96 flex items-center justify-center`}>
            {/* Removed the large background glow as requested */}

            <svg
                className="w-full h-full overflow-visible animate-float"
                viewBox="0 0 400 400"
                style={{ filter: "drop-shadow(0px 10px 20px rgba(0,0,0,0.5))" }}
            >
                <defs>
                    <linearGradient id="controllerFill" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#27272a" /> {/* zinc-800 */}
                        <stop offset="100%" stopColor="#18181b" /> {/* zinc-900 */}
                    </linearGradient>
                    <linearGradient id="highlight" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="rgba(255,255,255,0.1)" />
                        <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                    </linearGradient>
                    <linearGradient id="dotGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#F472B6" /> {/* Pink */}
                        <stop offset="50%" stopColor="#A855F7" /> {/* Purple */}
                        <stop offset="100%" stopColor="#22D3EE" /> {/* Cyan */}
                    </linearGradient>
                </defs>

                {/* Main Body - Solid Grey Filled */}
                <path
                    id="controller-outline"
                    d="M 95 140 
               C 95 100, 130 90, 150 90
               L 250 90
               C 270 90, 305 100, 305 140
               L 315 220
               C 325 260, 290 270, 270 240
               Q 200 210, 130 240
               C 110 270, 75 260, 85 220
               L 95 140
               Z"
                    fill="url(#controllerFill)"
                    stroke="#3f3f46" // zinc-700
                    strokeWidth="1"
                />

                {/* Subtle highlight overlay */}
                <path
                    d="M 95 140 
               C 95 100, 130 90, 150 90
               L 250 90
               C 270 90, 305 100, 305 140
               L 315 220
               C 325 260, 290 270, 270 240
               Q 200 210, 130 240
               C 110 270, 75 260, 85 220
               L 95 140
               Z"
                    fill="url(#highlight)"
                    className="pointer-events-none"
                    style={{ mixBlendMode: 'overlay' }}
                />


                {/* Touchpad Area */}
                <path
                    d="M 155 100 L 245 100 L 240 140 L 160 140 Z"
                    fill="#18181b" // zinc-900
                    stroke="#3f3f46" // zinc-700
                    strokeWidth="1"
                />

                {/* Joysticks */}
                <circle cx="150" cy="190" r="22" fill="#18181b" stroke="#3f3f46" strokeWidth="1" />
                <circle cx="250" cy="190" r="22" fill="#18181b" stroke="#3f3f46" strokeWidth="1" />

                {/* Inner Joystick details */}
                <circle cx="150" cy="190" r="12" fill="#27272a" />
                <circle cx="250" cy="190" r="12" fill="#27272a" />

                {/* Buttons - Right Side */}
                <circle cx="300" cy="150" r="8" fill="#18181b" /> {/* Top */}
                <circle cx="320" cy="170" r="8" fill="#18181b" /> {/* Right */}
                <circle cx="280" cy="170" r="8" fill="#18181b" /> {/* Left */}
                <circle cx="300" cy="190" r="8" fill="#18181b" /> {/* Bottom */}

                {/* D-Pad - Left Side - Simplified */}
                <rect x="80" y="160" width="10" height="20" rx="2" fill="#18181b" />
                <rect x="110" y="160" width="10" height="20" rx="2" fill="#18181b" />
                <rect x="90" y="150" width="20" height="10" rx="2" fill="#18181b" />
                <rect x="90" y="180" width="20" height="10" rx="2" fill="#18181b" />

                {/* Animated RGB Dot Tracing the Boundary */}
                {glow && (
                    <circle r="4" fill="url(#dotGradient)" className="filter drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]">
                        <animateMotion
                            dur="6s"
                            repeatCount="indefinite"
                            rotate="auto" // Orient along path if needed, but for a dot it doesn't matter much.
                        >
                            <mpath href="#controller-outline" />
                        </animateMotion>
                    </circle>
                )}

            </svg>
            <style jsx global>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                }
                .animate-float {
                    animation: float 6s ease-in-out infinite;
                }
            `}</style>
        </div>
    )
}
