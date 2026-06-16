"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { ParticleBackground } from "@/components/particle-background"
import { SpotifySidebar } from "@/components/spotify-sidebar"
import { MobileNav } from "@/components/mobile-nav"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ExperienceSection } from "@/components/ExperienceSection" 
import { AchievementsSection } from "@/components/achievements-section"
import { ProjectSection } from "@/components/projects"
import { ContactSection } from "@/components/contact-section"
import { NowPlayingBar } from "@/components/now-playing-bar"

const sections = ["home", "about", "experience", "projects", "achievements", "contact"]

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home")
  const mainRef = useRef<HTMLDivElement>(null)
  const isScrolling = useRef(false)

  // Scroll spy to track active section
  useEffect(() => {
    const main = mainRef.current
    if (!main) return

    const handleScroll = () => {
      if (isScrolling.current) return

      const scrollPos = main.scrollTop + 200
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(id)
          break
        }
      }
    }

    main.addEventListener("scroll", handleScroll, { passive: true })
    return () => main.removeEventListener("scroll", handleScroll)
  }, [])

  const handleNavigate = useCallback((section: string) => {
    const el = document.getElementById(section)
    const main = mainRef.current
    if (!el || !main) return

    isScrolling.current = true
    setActiveSection(section)

    main.scrollTo({
      top: el.offsetTop,
      behavior: "smooth",
    })

    setTimeout(() => {
      isScrolling.current = false
    }, 800)
  }, [])

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Particle background */}
      <ParticleBackground />

      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <SpotifySidebar activeSection={activeSection} onNavigate={handleNavigate} />
      </div>

      {/* Mobile nav */}
      <MobileNav activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Main scrollable content */}
      <main
        ref={mainRef}
        className="flex-1 lg:ml-64 overflow-y-auto relative z-10 pb-20"
      >
        {/* Spacer for mobile nav */}
        <div className="h-14 lg:hidden" />

        <HeroSection onNavigate={handleNavigate} />
        <AboutSection />
        <ExperienceSection />
        <ProjectSection />
        <AchievementsSection />
        <ContactSection />

        {/* Footer */}
        <footer className="py-8 px-8 text-center border-t border-border">
          <p className="text-muted-foreground text-sm">
            Designed & Built by <span className="text-primary font-semibold">Anshika Jain</span>
          </p>
          <p className="text-muted-foreground/60 text-xs mt-1 font-mono">
            Inspired by Spotify
          </p>
        </footer>
      </main>

      {/* Now playing bar */}
      <NowPlayingBar activeSection={activeSection} onNavigate={handleNavigate} />
    </div>
  )
}
