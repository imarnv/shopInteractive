"use client"

import { useMemo } from "react"

export function LaptopBackgroundLight() {
    // Static state: "front-open"
    const animationState = "front-open"

    // Stroke Dasharray logic (Static full draw)
    const pathLength = 1000
    const dashOffset = 0 // Fully drawn

    // Generate Gear Path (Same as LaptopSVG)
    const gearPath = useMemo(() => {
        const cx = 400
        const cy = 300
        const outerR = 525
        const innerR = 400
        const teeth = 8
        let d = ""

        for (let i = 0; i < teeth; i++) {
            const angle = (Math.PI * 2 * i) / teeth
            const toothWidth = (Math.PI * 2) / (teeth * 2.5)

            const a1 = angle - toothWidth * 0.8
            const x1 = cx + Math.cos(a1) * innerR
            const y1 = cy + Math.sin(a1) * innerR

            const a2 = angle - toothWidth * 0.4
            const x2 = cx + Math.cos(a2) * outerR
            const y2 = cy + Math.sin(a2) * outerR

            const a3 = angle + toothWidth * 0.4
            const x3 = cx + Math.cos(a3) * outerR
            const y3 = cy + Math.sin(a3) * outerR

            const a4 = angle + toothWidth * 0.8
            const x4 = cx + Math.cos(a4) * innerR
            const y4 = cy + Math.sin(a4) * innerR

            if (i === 0) {
                d += `M ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y3} L ${x4} ${y4}`
            } else {
                d += ` L ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y3} L ${x4} ${y4}`
            }
        }
        return d + " Z"
    }, [])

    return (
        <div className="relative w-[600px] h-[400px] transition-all duration-1000 overflow-visible translate-x-[-10%] opacity-50 grayscale contrast-50">
            {/* Applied opacity and grayscale to make it background-appropriate and gray as requested */}
            <svg
                viewBox="0 -100 800 800"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full overflow-visible"
            >

                {/* FRONT VIEW GROUP - Static */}
                <g className="opacity-100 scale-100 translate-x-0">

                    <>
                        {/* Screen Outer - Gray Fill as requested */}
                        <path
                            d="M 150 100 L 650 100 L 650 400 L 150 400 Z"
                            stroke="#888888"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            fill="#f0f0f0"
                        />
                        {/* Screen Inner Bezel */}
                        <path
                            d="M 170 120 L 630 120 L 630 380 L 170 380 Z"
                            stroke="#888888"
                            strokeWidth="2"
                            strokeLinecap="round"
                            fill="#e5e5e5"
                        />

                        {/* Base Top (Keyboard Area) */}
                        <path
                            d="M 100 500 L 700 500 L 650 400 L 150 400 Z"
                            stroke="#888888"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            fill="#f0f0f0"
                        />

                        {/* Base Thickness/Bottom */}
                        <path
                            d="M 100 500 L 700 500 L 700 520 L 100 520 Z"
                            stroke="#888888"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            fill="#e5e5e5"
                        />

                        {/* Trackpad */}
                        <path
                            d="M 320 505 L 480 505 L 480 440 L 320 440 Z"
                            stroke="#888888"
                            strokeWidth="2"
                            strokeLinecap="round"
                            fill="#dedede"
                        />
                    </>
                </g>

                {/* Floating/Drawing Lines & Gear Effect */}
                <g className="opacity-100">

                    {/* Massive Gear/Cogwheel Background - Gray Rotating */}
                    <path
                        d={gearPath}
                        stroke="#aaaaaa"
                        strokeWidth="4"
                        strokeLinejoin="round"
                        className="opacity-50 animate-[spin_60s_linear_infinite]"
                        style={{ transformOrigin: "400px 300px" }}
                    />

                    {/* Inner Accent Circle for Gear */}
                    <circle cx="400" cy="300" r="325" stroke="#aaaaaa" strokeWidth="1" className="opacity-40" />

                </g>
            </svg>
        </div>
    )
}
