"use client"

import { Home, User, Award, Mail, Github, Linkedin, ExternalLink, Briefcase, FolderGit2 } from "lucide-react"
import Image from "next/image"

interface SidebarProps {
  activeSection: string
  onNavigate: (section: string) => void
}

const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "achievements", label: "Achievements", icon: Award },
  { id: "contact", label: "Contact", icon: Mail },
]

export function SpotifySidebar({ activeSection, onNavigate }: SidebarProps) {
  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-sidebar flex flex-col z-50 border-r border-border">
      {/* Logo Area */}
      <div className="p-6 pb-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">A</span>
          </div>
          <span className="text-foreground font-bold text-lg tracking-tight">Anshika Jain</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4">
        <ul className="flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeSection === item.id
            return (
              <li key={item.id}>
                <button
                  onClick={() => onNavigate(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-sidebar-foreground hover:text-foreground hover:bg-sidebar-accent"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </button>
              </li>
            )
          })}
        </ul>

        {/* Playlist-style section */}
        <div className="mt-8 pt-6 border-t border-border">
          <p className="px-3 text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
            Quick Links
          </p>
          <ul className="flex flex-col gap-0.5">
            <li>
              <a
                href="https://www.linkedin.com/in/anshika-jain-90b635378"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-sidebar-foreground hover:text-foreground hover:bg-sidebar-accent transition-all duration-200"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
                <ExternalLink className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100" />
              </a>
            </li>
            <li>
              <a
                href="#"
                className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-sidebar-foreground hover:text-foreground hover:bg-sidebar-accent transition-all duration-200"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Now Playing - Profile Card */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-primary/50">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/anshika-jDeEE0kaYSnkpO2jp2BUNmG8Igri0V.jpg"
              alt="Anshika Jain"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-foreground truncate">Anshika Jain</p>
            <p className="text-xs text-muted-foreground truncate">CS Student</p>
          </div>
          {/* Equalizer animation */}
          <div className="flex items-end gap-0.5 h-4" aria-hidden="true">
            {[0, 0.2, 0.4, 0.1].map((delay, i) => (
              <div
                key={i}
                className="w-0.5 bg-primary rounded-full"
                style={{
                  animation: `equalizer 0.8s ease-in-out ${delay}s infinite alternate`,
                  height: "4px",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </aside>
  )
}
