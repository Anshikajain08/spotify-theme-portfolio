"use client"

import { useEffect, useState, useRef, useCallback } from "react"

const chars = "WEB DEVELOPER"

interface ScrambleTextProps {
  text: string
  className?: string
  delay?: number
  speed?: number
  triggerOnView?: boolean
}

export function ScrambleText({
  text,
  className = "",
  delay = 0,
  speed = 30,
  triggerOnView = true,
}: ScrambleTextProps) {
  const [display, setDisplay] = useState("")
  const [hasTriggered, setHasTriggered] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  const scramble = useCallback(() => {
    let iteration = 0
    const length = text.length
    const interval = setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, i) => {
            if (char === " ") return " "
            if (i < iteration) return text[i]
            return chars[Math.floor(Math.random() * chars.length)]
          })
          .join("")
      )
      iteration += 1 / 2
      if (iteration >= length) {
        setDisplay(text)
        clearInterval(interval)
      }
    }, speed)

    return () => clearInterval(interval)
  }, [text, speed])

  useEffect(() => {
    if (!triggerOnView) {
      const timeout = setTimeout(scramble, delay)
      return () => clearTimeout(timeout)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasTriggered) {
          setHasTriggered(true)
          setTimeout(scramble, delay)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [triggerOnView, delay, scramble, hasTriggered])

  // Hover re-scramble
  const handleMouseEnter = () => {
    scramble()
  }

  return (
    <span
      ref={ref}
      className={`${className} inline-block`}
      onMouseEnter={handleMouseEnter}
    >
      {display || (triggerOnView ? "\u00A0".repeat(text.length) : text)}
    </span>
  )
}
