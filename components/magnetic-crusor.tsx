"use client"

import { useEffect, useRef, useState } from "react"

export function MagneticCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const pos = useRef({ x: 0, y: 0 })
  const trailPos = useRef({ x: 0, y: 0 })

  useEffect(() => {
    // Only show custom cursor on desktop
    const isTouchDevice = "ontouchstart" in window
    if (isTouchDevice) return

    setIsVisible(true)

    const handleMouseMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY }
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const isInteractive =
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("button") ||
        target.closest("a") ||
        target.closest("[role='button']")
      setIsHovering(!!isInteractive)
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }
    const handleMouseEnter = () => {
      setIsVisible(true)
    }

    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("mouseover", handleMouseOver)
    document.documentElement.addEventListener("mouseleave", handleMouseLeave)
    document.documentElement.addEventListener("mouseenter", handleMouseEnter)

    let animId: number
    const animate = () => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px)`
      }
      // Trail follows with easing
      trailPos.current.x += (pos.current.x - trailPos.current.x) * 0.15
      trailPos.current.y += (pos.current.y - trailPos.current.y) * 0.15
      if (trailRef.current) {
        trailRef.current.style.transform = `translate(${trailPos.current.x}px, ${trailPos.current.y}px)`
      }
      animId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseover", handleMouseOver)
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave)
      document.documentElement.removeEventListener("mouseenter", handleMouseEnter)
      cancelAnimationFrame(animId)
    }
  }, [])

  if (!isVisible) return null

  return (
    <>
      {/* Hide default cursor globally */}
      <style jsx global>{`
        @media (pointer: fine) {
          * { cursor: none !important; }
        }
      `}</style>

      {/* Trail (larger, glowing) */}
      <div
        ref={trailRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{ willChange: "transform" }}
        aria-hidden="true"
      >
        <div
          className={`rounded-full -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out ${
            isHovering
              ? "w-14 h-14 bg-primary/15 border-2 border-primary/40"
              : "w-10 h-10 bg-primary/10 border border-primary/20"
          }`}
          style={{
            boxShadow: isHovering
              ? "0 0 30px rgba(29, 185, 84, 0.3), 0 0 60px rgba(29, 185, 84, 0.1)"
              : "0 0 20px rgba(29, 185, 84, 0.15)",
          }}
        />
      </div>

      {/* Core cursor (small, solid) */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{ willChange: "transform" }}
        aria-hidden="true"
      >
        <div
          className={`rounded-full -translate-x-1/2 -translate-y-1/2 transition-all duration-150 ${
            isHovering ? "w-2 h-2 bg-primary" : "w-1.5 h-1.5 bg-foreground"
          }`}
        />
      </div>
    </>
  )
}
