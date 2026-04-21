"use client"

import { useEffect, useState, useMemo } from "react"

interface LaptopSVGProps {
    drawProgress: number
    active: boolean
}

export function LaptopSVG({ drawProgress, active }: LaptopSVGProps) {
    const [animationState, setAnimationState] = useState<"side-closed" | "side-opening" | "morphing" | "front-open">("side-closed")

    useEffect(() => {
        if (!active) return

        // Sequence timing
        // 0s-1s: Draw Side Closed (handled by drawProgress prop passed from parent)

        // 1.5s: Start Opening
        const openTimer = setTimeout(() => {
            setAnimationState("side-opening")
        }, 1500)

        // 2.5s: Start Morph/Rotate to Front
        const morphTimer = setTimeout(() => {
            setAnimationState("morphing")
        }, 2500)

        // 3.5s: Finalize Front View
        const frontTimer = setTimeout(() => {
            setAnimationState("front-open")
        }, 3200)

        return () => {
            clearTimeout(openTimer)
            clearTimeout(morphTimer)
            clearTimeout(frontTimer)
        }
    }, [active])

    // Stroke Dasharray logic
    const pathLength = 1000
    const dashOffset = pathLength - (pathLength * drawProgress) / 100

    // Generate Gear Path
    const gearPath = useMemo(() => {
        const cx = 400
        const cy = 300
        const outerR = 525
        const innerR = 400
        const teeth = 8
        let d = ""

        for (let i = 0; i < teeth; i++) {
            const angle = (Math.PI * 2 * i) / teeth
            const toothWidth = (Math.PI * 2) / (teeth * 2.5) // Adjust for tooth shape

            // Points
            // 1. Start Inner
            const a1 = angle - toothWidth * 0.8
            const x1 = cx + Math.cos(a1) * innerR
            const y1 = cy + Math.sin(a1) * innerR

            // 2. Start Outer (Base of tooth)
            const a2 = angle - toothWidth * 0.4
            const x2 = cx + Math.cos(a2) * outerR
            const y2 = cy + Math.sin(a2) * outerR

            // 3. End Outer (Tip of tooth)
            const a3 = angle + toothWidth * 0.4
            const x3 = cx + Math.cos(a3) * outerR
            const y3 = cy + Math.sin(a3) * outerR

            // 4. End Inner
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
        <div className={`relative w-[600px] h-[400px] transition-all duration-1000 overflow-visible ${animationState === "front-open" ? "translate-x-[-10%]" : ""
            }`}>
            <svg
                viewBox="0 -100 800 800"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full overflow-visible"
            >
                {/* SIDE VIEW GROUP */}
                <g
                    className={`transition-all duration-700 ease-in-out ${animationState === "morphing" || animationState === "front-open"
                        ? "opacity-0 -translate-x-10 scale-90"
                        : "opacity-100"
                        }`}
                >
                    {/* Side Base */}
                    <path
                        d="M 200 400 L 500 400 L 500 415 L 200 415 Z"
                        stroke="black"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeDasharray={pathLength}
                        strokeDashoffset={dashOffset}
                    />

                    {/* Side Lid - Animated Rotation */}
                    {/* Pivot point roughly at (500, 400) - the hinge */}
                    <g style={{
                        transformOrigin: "500px 400px",
                        transform: animationState === "side-closed" ? "rotate(0deg)" : "rotate(100deg)",
                        transition: "transform 1s ease-in-out"
                    }}>
                        <path
                            d="M 200 400 L 500 400 L 500 390 L 200 390 Z"
                            stroke="black"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeDasharray={pathLength}
                            strokeDashoffset={dashOffset}
                        />
                    </g>
                </g>


                {/* FRONT VIEW GROUP */}
                <g
                    className={`transition-all duration-1000 ease-in-out ${animationState === "morphing" || animationState === "front-open"
                        ? "opacity-100 scale-100 translate-x-0"
                        : "opacity-0 scale-110 translate-x-20"
                        }`}
                >
                    {/* Only show/draw this when we reach the morph stage or later */}
                    {(animationState === "morphing" || animationState === "front-open") && (
                        <>
                            {/* Screen Outer */}
                            <path
                                d="M 150 100 L 650 100 L 650 400 L 150 400 Z"
                                stroke="black"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="animate-draw-path"
                                style={{ animationDuration: "1.5s", animationFillMode: "forwards" }}
                            />
                            {/* Screen Inner Bezel */}
                            <path
                                d="M 170 120 L 630 120 L 630 380 L 170 380 Z"
                                stroke="black"
                                strokeWidth="2"
                                strokeLinecap="round"
                                opacity="0.5"
                                className="animate-draw-path"
                                style={{ animationDuration: "1.5s", animationDelay: "0.2s", animationFillMode: "forwards" }}
                            />

                            {/* Base Top (Keyboard Area) */}
                            <path
                                d="M 100 500 L 700 500 L 650 400 L 150 400 Z"
                                stroke="black"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="animate-draw-path"
                                style={{ animationDuration: "1.5s", animationDelay: "0.5s", animationFillMode: "forwards" }}
                            />

                            {/* Base Thickness/Bottom */}
                            <path
                                d="M 100 500 L 700 500 L 700 520 L 100 520 Z"
                                stroke="black"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="animate-draw-path"
                                style={{ animationDuration: "1.5s", animationDelay: "0.6s", animationFillMode: "forwards" }}
                            />

                            {/* Trackpad */}
                            <path
                                d="M 320 505 L 480 505 L 480 440 L 320 440 Z"
                                stroke="black"
                                strokeWidth="2"
                                strokeLinecap="round"
                                opacity="0.7"
                                className="animate-draw-path"
                                style={{ animationDuration: '1s', animationDelay: '1s', animationFillMode: 'forwards' }}
                            />
                        </>
                    )}
                </g>

                {/* Floating/Drawing Lines & Gear Effect (Subtle Professionalism) */}
                <g className={`transition-opacity duration-1000 ease-in-out ${animationState === "front-open" ? "opacity-100" : "opacity-0"}`}>

                    {/* Brass/Gold Accent on Trackpad/Base */}
                    <rect x="320" y="440" width="160" height="65" rx="4"
                        stroke="#D4AF37" strokeWidth="1.5" fill="none" className="opacity-80" />

                    {/* Subtle Brass Reflection line */}
                    <path d="M 100 520 L 700 520" stroke="#D4AF37" strokeWidth="2" strokeOpacity="0.4" />

                    {/* Massive Gear/Cogwheel Background - Rotating */}
                    <path
                        d={gearPath}
                        stroke="#d4af37ff"
                        strokeWidth="4"
                        strokeLinejoin="round"
                        className="opacity-80 animate-[spin_60s_linear_infinite]"
                        style={{ transformOrigin: "400px 300px" }}
                    />

                    {/* Inner Accent Circle for Gear */}
                    <circle cx="400" cy="300" r="325" stroke="#D4AF37" strokeWidth="1" className="opacity-40" />

                </g>
            </svg>
        </div>
    )
}
