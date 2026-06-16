"use client"

import { useEffect, useRef, useState } from "react"
import { BrainCircuit, Briefcase, Code2, ExternalLink } from "lucide-react"

const experiences = [
   {
    role: "AI/ML Summer Intern",
    org: "Indian Institute of Computing and Technology (IICT)",
    duration: "June 2026 – Aug 2026",
    type: "Internship",
    description:
      "Developing an AI-driven developer productivity platform as part of an advanced AI/ML internship program. Engineered a system to accelerate repository mastery by automating architectural synthesis, surfacing critical entry points, proactively mitigating technical risk, and powering an intelligent query engine for real-time codebase exploration.",
    skills: ["Python", "Machine Learning", "OpenAI API", "LangChain", "Vector Databases"],
    color: "from-[#6366f1]/20 to-[#a855f7]/20",
    icon: BrainCircuit,
    current: true,
  },
  {
    role: "Team Head — Web Development",
    org: "ACM Student Chapter, MUJ",
    duration: "May 2026 – Present",
    type: "leadership",
    description:
      "Leading the web development team at the ACM Student Chapter, Manipal University Jaipur. Responsible for planning and executing web projects, mentoring junior members, driving technical decisions, and representing the chapter's digital presence across events and initiatives.",
    skills: ["Team Leadership", "React", "Next.js", "Project Management", "Mentoring"],
    color: "from-[#FFD700]/20 to-[#1DB954]/20",
    icon: Briefcase,
    current: true,
  },
  {
    role: "Junior Committee Member — Web Development",
    org: "ACM SIGBED Chapter, MUJ",
    duration: "Oct 2025 – May 2026",
    type: "full-time",
    description:
      "Contributed to the web development vertical of the ACM SIGBED student chapter at Manipal University Jaipur. Collaborated on building and maintaining chapter web assets, participated in technical workshops, and supported event coordination for the SIGBED community.",
    skills: ["HTML", "CSS", "JavaScript", "React", "Team Collaboration"],
    color: "from-[#1DB954]/20 to-[#00B4D8]/20",
    icon: Code2,
    current: false,
  },
 
]

export function ExperienceSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.05 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 px-8"
      style={{
        background:
          "linear-gradient(180deg, hsl(0 0% 7%) 0%, hsl(220 40% 10% / 0.3) 50%, hsl(0 0% 7%) 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div
          className={`mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-primary" />
            <span className="text-primary text-sm font-mono font-bold uppercase tracking-widest">
              Experience
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Where I've <span className="text-primary">Contributed</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className={`absolute left-6 top-0 bottom-0 w-px bg-border transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 scale-y-100" : "opacity-0 scale-y-0"
            }`}
            style={{ transformOrigin: "top" }}
          />

          <div className="space-y-10">
            {experiences.map((exp, i) => {
              const Icon = exp.icon
              return (
                <div
                  key={exp.role}
                  className={`relative flex gap-8 transition-all duration-700 ${
                    isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
                  }`}
                  style={{ transitionDelay: `${400 + i * 200}ms` }}
                >
                  {/* Timeline dot */}
                  <div className="relative flex-shrink-0 flex flex-col items-center">
                    <div
                      className={`w-12 h-12 rounded-full border-2 flex items-center justify-center z-10 transition-all duration-500 ${
                        exp.current
                          ? "bg-primary border-primary shadow-[0_0_20px_rgba(29,185,84,0.4)]"
                          : "bg-card border-border"
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 ${exp.current ? "text-primary-foreground" : "text-primary"}`}
                      />
                    </div>
                    {/* Pulse ring for current */}
                    {exp.current && (
                      <div className="absolute inset-0 w-12 h-12 rounded-full border-2 border-primary animate-ping opacity-30" />
                    )}
                  </div>

                  {/* Card */}
                  <div
                    className={`group relative flex-1 bg-card border border-border rounded-xl overflow-hidden transition-all duration-500 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(29,185,84,0.1)] hover:-translate-y-1 mb-2`}
                  >
                    {/* Gradient accent on hover */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${exp.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                    />

                    <div className="relative p-6">
                      {/* Header row */}
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-bold text-foreground text-lg group-hover:text-primary transition-colors duration-300">
                              {exp.role}
                            </h3>
                            {exp.current && (
                              <span className="text-xs font-mono font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20">
                                Current
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mt-1 flex items-center gap-1">
                            <ExternalLink className="w-3 h-3" />
                            {exp.org}
                          </p>
                        </div>
                        <span className="text-xs font-mono text-primary bg-primary/10 px-3 py-1 rounded-full shrink-0 whitespace-nowrap">
                          {exp.duration}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                        {exp.description}
                      </p>

                      {/* Skills */}
                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="text-xs font-mono text-foreground/70 bg-muted px-2.5 py-1 rounded-md border border-border group-hover:border-primary/20 transition-colors duration-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}