"use client"

import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement | null>(null)
  const trailRef = useRef<HTMLDivElement | null>(null)
  const pos = useRef({ x: 0, y: 0 })
  const target = useRef({ x: typeof window !== "undefined" ? window.innerWidth / 2 : 0, y: typeof window !== "undefined" ? window.innerHeight / 2 : 0 })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined") return
    // disable on touch devices
    if ("ontouchstart" in window) return
    setMounted(true)

    const handleMove = (e: MouseEvent) => {
      target.current.x = e.clientX
      target.current.y = e.clientY
    }
    window.addEventListener("mousemove", handleMove)

    let raf = 0
    const animate = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.16
      pos.current.y += (target.current.y - pos.current.y) * 0.16

      if (glowRef.current) {
        // center the large glow around cursor
        glowRef.current.style.transform = `translate3d(${target.current.x - 300}px, ${target.current.y - 300}px, 0)`
      }
      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${pos.current.x - 8}px, ${pos.current.y - 8}px, 0)`
      }
      raf = requestAnimationFrame(animate)
    }
     animate()

    return () => {
      window.removeEventListener("mousemove", handleMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  if (!mounted || typeof document === "undefined") return null

  const node = (
    <>
      <div
        ref={glowRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 600,
          height: 600,
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 2147483000,
          opacity: 0.7,
          background: "radial-gradient(circle, rgba(29,185,84,0.45) 0%, transparent 65%)",
          willChange: "transform",
          mixBlendMode: "screen",
          transform: `translate3d(${target.current.x - 300}px, ${target.current.y - 300}px, 0)`,
        }}
      />
       <div
        ref={trailRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 14,
          height: 14,
          borderRadius: 9999,
          pointerEvents: "none",
          zIndex: 2147483001,
          background: "rgba(29,185,84,1)",
          boxShadow: "0 0 18px rgba(29,185,84,0.9)",
          willChange: "transform",
          transform: `translate3d(${pos.current.x - 8}px, ${pos.current.y - 8}px, 0)`,
          transition: "width 120ms ease, height 120ms ease",
        }}
      />
    </>
  )

  return createPortal(node, document.body)
}
   