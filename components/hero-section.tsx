"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { ChevronDown, Play, Sparkles } from "lucide-react"

const roles = [
  "Software Developer",
  "AI Enthusiast",
  "Problem Solver",
  "Tech Innovator",
]

export function HeroSection({ onNavigate }: { onNavigate: (section: string) => void }) {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[roleIndex]
    let timeout: NodeJS.Timeout

    if (!isDeleting) {
      if (displayText.length < currentRole.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentRole.slice(0, displayText.length + 1))
        }, 80)
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 2000)
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1))
        }, 40)
      } else {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % roles.length)
      }
    }

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, roleIndex])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center"
      style={{
        background: "linear-gradient(180deg, hsl(141 73% 20% / 0.4) 0%, hsl(0 0% 7%) 60%)",
      }}
    >
      <div className="w-full max-w-6xl mx-auto px-8 py-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left content */}
          <div className="flex-1 animate-slide-up">
            <div className="flex items-center gap-2 mb-6">
              <div className="h-px w-8 bg-primary" />
              <span className="text-primary text-sm font-mono font-bold uppercase tracking-widest">
                Portfolio
              </span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold text-foreground leading-tight mb-4 text-balance">
              {"Hi, I'm"}
              <br />
              <span className="text-primary">Anshika Jain</span>
            </h1>

            <div className="h-10 mb-6 flex items-center">
              <span className="text-xl lg:text-2xl text-muted-foreground font-mono">
                {'> '}{displayText}
                <span className="animate-pulse text-primary">|</span>
              </span>
            </div>

            <p className="text-muted-foreground text-lg leading-relaxed max-w-xl mb-8">
              Hard-working and detail-oriented computer science student with excellent
              problem-solving skills. Passionate about building innovative tech solutions
              and looking forward to starting a tech-based startup.
            </p>

            <div className="flex items-center gap-4">
              <button
                onClick={() => onNavigate("about")}
                className="group flex items-center gap-3 bg-primary text-primary-foreground px-8 py-3.5 rounded-full font-bold text-sm transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(29,185,84,0.3)]"
              >
                <Play className="w-4 h-4 fill-current" />
                Explore My Work
              </button>
              <button
                onClick={() => onNavigate("achievements")}
                className="flex items-center gap-3 border border-border text-foreground px-8 py-3.5 rounded-full font-bold text-sm transition-all duration-300 hover:border-primary hover:text-primary hover:scale-105"
              >
                <Sparkles className="w-4 h-4" />
                Achievements
              </button>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 mt-12 pt-8 border-t border-border">
              {[
                { value: "95%ile", label: "JEE Mains" },
                { value: "4+", label: "Certifications" },
                { value: "88%", label: "Class XII" },
              ].map((stat, i) => (
                <div
                  key={stat.label}
                  className="animate-slide-up"
                  style={{ animationDelay: `${0.8 + i * 0.15}s` }}
                >
                  <p className="text-2xl lg:text-3xl font-bold text-primary">{stat.value}</p>
                  <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Profile Image */}
          <div
            className="relative animate-scale-in"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="relative w-72 h-72 lg:w-96 lg:h-96">
              {/* Rotating ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/30 animate-spin-slow" />
              {/* Glowing backdrop */}
              <div className="absolute inset-4 rounded-full bg-primary/10 blur-2xl" />
              {/* Image */}
              <div className="absolute inset-6 rounded-full overflow-hidden ring-4 ring-primary/40 shadow-[0_0_60px_rgba(29,185,84,0.2)]">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/anshika-jDeEE0kaYSnkpO2jp2BUNmG8Igri0V.jpg"
                  alt="Anshika Jain - Aspiring Software Developer"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {/* Floating badges */}
              <div
                className="absolute -right-4 top-1/4 bg-card border border-border rounded-lg px-3 py-2 shadow-xl animate-float"
                style={{ animationDelay: "0s" }}
              >
                <p className="text-xs font-bold text-primary">Google AI</p>
                <p className="text-[10px] text-muted-foreground">Certified</p>
              </div>
              <div
                className="absolute -left-4 bottom-1/4 bg-card border border-border rounded-lg px-3 py-2 shadow-xl animate-float"
                style={{ animationDelay: "1.5s" }}
              >
                <p className="text-xs font-bold text-primary">Microsoft</p>
                <p className="text-[10px] text-muted-foreground">SOAR AI</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: "1.5s" }}>
          <span className="text-xs text-muted-foreground font-mono uppercase tracking-widest">Scroll</span>
          <ChevronDown className="w-5 h-5 text-primary animate-bounce" />
        </div>
      </div>
    </section>
  )
}
