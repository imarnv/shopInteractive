"use client"

import React from "react"

export function ControllerSVG({ drawProgress, glow }: { drawProgress: number; glow: boolean }) {
    // A simplified game controller path
    // M = Move to, C = Curve to, L = Line to
    // Outline of a generic gamepad geometry

    // Total length is rough estimate for dasharray; user can tweak if needed.
    const pathLength = 1500;

    return (
        <div className={`relative w-64 h-64 md:w-96 md:h-96 flex items-center justify-center transition-all duration-1000 ${glow ? 'opacity-100' : 'opacity-100'}`}>
            {/* Glow Filter Defs */}
            <svg className="absolute w-full h-full overflow-visible" viewBox="0 0 400 400">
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
                    d="M 95 140 
               C 95 100, 130 90, 150 90
               L 250 90
               C 270 90, 305 100, 305 140
               L 315 220
               C 325 260, 290 270, 270 240
               Q 200 210, 130 240
               C 110 270, 75 260, 85 220
               L 95 140
               Z
               
               M 155 100 L 245 100 L 240 140 L 160 140 Z
               
               M 155 190 a 22 22 0 1 0 44 0 a 22 22 0 1 0 -44 0
               M 245 190 a 22 22 0 1 0 -44 0 a 22 22 0 1 0 44 0"
                    fill="none"
                    stroke={glow ? "url(#controllerGradient)" : "white"}
                    strokeWidth={glow ? "3" : "2"}
                    strokeLinecap="round"
                    strokeDasharray={pathLength}
                    strokeDashoffset={pathLength - (pathLength * drawProgress) / 100}
                    className={`transition-all duration-[2000ms] ease-in-out ${glow ? 'filter drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]' : ''}`}
                    // We use standard CSS transition for the offset if we were manipulating style directly, 
                    // but react update works too. for smoother anim, CSS variable is better but this is fine for now.
                    style={{
                        transition: "stroke-dashoffset 2s ease-out, stroke 1s ease, filter 1s ease"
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
