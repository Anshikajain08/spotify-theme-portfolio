"use client"

import { Code, Brain, Shield, Globe, Database, Cpu, Terminal, Zap, Layers, Wifi } from "lucide-react"

const techs = [
  { name: "Python", icon: Code },
  { name: "C/C++", icon: Terminal },
  { name: "HTML/CSS", icon: Globe },
  { name: "AI & ML", icon: Brain },
  { name: "Cybersecurity", icon: Shield },
  { name: "Data Structures", icon: Database },
  { name: "Algorithms", icon: Cpu },
  { name: "Problem Solving", icon: Zap },
  { name: "Web Dev", icon: Layers },
  { name: "Networking", icon: Wifi },
]

export function TechMarquee() {
  const doubled = [...techs, ...techs]

  return (
    <div className="relative overflow-hidden py-6">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />

      <div className="flex animate-marquee">
        {doubled.map((tech, i) => {
          const Icon = tech.icon
          return (
            <div
              key={`${tech.name}-${i}`}
              className="flex items-center gap-2 px-6 py-3 mx-2 rounded-full border border-border bg-card/50 shrink-0 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 group"
            >
              <Icon className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
              <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground whitespace-nowrap transition-colors">
                {tech.name}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
