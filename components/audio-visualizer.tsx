"use client"

import { useEffect, useRef } from "react"

interface AudioVisualizerProps {
  isPlaying: boolean
  barCount?: number
}

export function AudioVisualizer({ isPlaying, barCount = 40 }: AudioVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const barsRef = useRef<number[]>([])
  const targetsRef = useRef<number[]>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Init bars
    if (barsRef.current.length === 0) {
      barsRef.current = Array.from({ length: barCount }, () => Math.random() * 0.3)
      targetsRef.current = Array.from({ length: barCount }, () => Math.random() * 0.3)
    }

    let animId: number
    let frame = 0

    const resize = () => {
      canvas.width = canvas.offsetWidth * 2
      canvas.height = canvas.offsetHeight * 2
    }
    resize()

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const w = canvas.width
      const h = canvas.height
      const barWidth = w / barCount
      const gap = 2

      frame++

      // Update targets periodically
      if (frame % 8 === 0 && isPlaying) {
        for (let i = 0; i < barCount; i++) {
          // Create a wave pattern with some randomness
          const wave = Math.sin((i / barCount) * Math.PI * 2 + frame * 0.05) * 0.3 + 0.5
          targetsRef.current[i] = wave * (0.3 + Math.random() * 0.7)
        }
      }

      if (!isPlaying && frame % 15 === 0) {
        for (let i = 0; i < barCount; i++) {
          targetsRef.current[i] = 0.05 + Math.random() * 0.08
        }
      }

      for (let i = 0; i < barCount; i++) {
        // Ease toward target
        barsRef.current[i] += (targetsRef.current[i] - barsRef.current[i]) * 0.12

        const barH = barsRef.current[i] * h
        const x = i * barWidth + gap / 2
        const bw = barWidth - gap

        // Draw bar with gradient
        const gradient = ctx.createLinearGradient(x, h, x, h - barH)
        gradient.addColorStop(0, "rgba(29, 185, 84, 0.8)")
        gradient.addColorStop(0.5, "rgba(29, 185, 84, 0.4)")
        gradient.addColorStop(1, "rgba(29, 185, 84, 0.1)")

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.roundRect(x, h - barH, bw, barH, [2, 2, 0, 0])
        ctx.fill()
      }

      animId = requestAnimationFrame(animate)
    }

    animate()
    window.addEventListener("resize", resize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener("resize", resize)
    }
  }, [isPlaying, barCount])

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      aria-hidden="true"
    />
  )
}
