"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Github, Linkedin, SkipBack, Play, Pause, SkipForward, Repeat, Shuffle, Volume2 } from "lucide-react"

const sections = ["home", "about", "achievements", "contact"]
const sectionLabels: Record<string, string> = {
  home: "Welcome Track",
  about: "About Me",
  achievements: "Certifications & Awards",
  contact: "Get in Touch",
}

export function NowPlayingBar({
  activeSection,
  onNavigate,
}: {
  activeSection: string
  onNavigate: (section: string) => void
}) {
  const [isPlaying, setIsPlaying] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!isPlaying) return
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 0.5))
    }, 100)
    return () => clearInterval(interval)
  }, [isPlaying])

  const currentIndex = sections.indexOf(activeSection)

  const handlePrev = () => {
    const prev = currentIndex > 0 ? currentIndex - 1 : sections.length - 1
    onNavigate(sections[prev])
    setProgress(0)
  }

  const handleNext = () => {
    const next = currentIndex < sections.length - 1 ? currentIndex + 1 : 0
    onNavigate(sections[next])
    setProgress(0)
  }

  return (
    <div className="fixed bottom-0 left-0 lg:left-64 right-0 h-20 bg-card/95 backdrop-blur-md border-t border-border flex items-center z-[100]">
      {/* Left - Now Playing */}
      <div className="flex items-center gap-3 w-72 px-4">
        <div className="relative w-12 h-12 rounded-md overflow-hidden shrink-0 shadow-lg">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/anshika-jDeEE0kaYSnkpO2jp2BUNmG8Igri0V.jpg"
            alt="Anshika Jain"
            fill
            className={`object-cover ${isPlaying ? "" : "grayscale"} transition-all duration-500`}
          />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-foreground truncate">
            {sectionLabels[activeSection] || "Anshika Jain"}
          </p>
          <p className="text-xs text-muted-foreground truncate">Anshika Jain - Portfolio</p>
        </div>
      </div>

      {/* Center - Controls */}
      <div className="flex-1 flex flex-col items-center justify-center gap-1 max-w-xl mx-auto">
        <div className="flex items-center gap-5">
          <button className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Shuffle">
            <Shuffle className="w-4 h-4" />
          </button>
          <button
            onClick={handlePrev}
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Previous section"
          >
            <SkipBack className="w-5 h-5 fill-current" />
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-8 h-8 bg-foreground text-background rounded-full flex items-center justify-center hover:scale-110 transition-transform"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
          </button>
          <button
            onClick={handleNext}
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Next section"
          >
            <SkipForward className="w-5 h-5 fill-current" />
          </button>
          <button className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Repeat">
            <Repeat className="w-4 h-4" />
          </button>
        </div>

        {/* Progress bar */}
        <div className="w-full flex items-center gap-2">
          <span className="text-[10px] text-muted-foreground font-mono w-8 text-right">
            {Math.floor(progress / 100 * 3)}:{String(Math.floor((progress / 100 * 180) % 60)).padStart(2, "0")}
          </span>
          <div className="flex-1 h-1 bg-secondary rounded-full group cursor-pointer relative">
            <div
              className="h-full bg-foreground group-hover:bg-primary rounded-full transition-colors relative"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-md" />
            </div>
          </div>
          <span className="text-[10px] text-muted-foreground font-mono w-8">3:00</span>
        </div>
      </div>

      {/* Right - Volume / Socials */}
      <div className="hidden lg:flex items-center gap-4 w-72 justify-end px-4">
        <a
          href="https://www.linkedin.com/in/anshika-jain-90b635378"
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-primary transition-colors"
          aria-label="LinkedIn"
        >
          <Linkedin className="w-4 h-4" />
        </a>
        <a
          href="#"
          className="text-muted-foreground hover:text-foreground transition-colors"
          aria-label="GitHub"
        >
          <Github className="w-4 h-4" />
        </a>
        <Volume2 className="w-4 h-4 text-muted-foreground" />
        <div className="w-20 h-1 bg-secondary rounded-full">
          <div className="w-3/4 h-full bg-foreground rounded-full" />
        </div>
      </div>
    </div>
  )
}
