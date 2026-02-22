"use client"

import { useEffect, useRef, useState } from "react"
import { GraduationCap, Code, Brain, Shield, MessageSquare, TrendingUp } from "lucide-react"

const education = [
  {
    school: "Manipal University Jaipur",
    degree: "BTech Computer Science",
    year: "2025 - 2029",
    grade: "In Progress",
  },
  {
    school: "Delhi Public School",
    degree: "Grade XII",
    year: "2025",
    grade: "88%",
  },
  {
    school: "GD Goenka Public School",
    degree: "Grade X",
    year: "2023",
    grade: "95%",
  },
]

const technicalSkills = [
  { name: "Python", level: 85, icon: Code },
  { name: "C/C++", level: 75, icon: Code },
  { name: "HTML/CSS", level: 80, icon: Code },
  { name: "AI & ML", level: 70, icon: Brain },
  { name: "Cybersecurity", level: 65, icon: Shield },
]

const softSkills = [
  "Leadership Skills",
  "Digital Marketing",
  "Critical Thinking",
  "Communication Skills",
  "Problem Solving",
  "Team Collaboration",
]

function AnimatedSkillBar({ name, level, delay, icon: Icon }: { name: string; level: number; delay: number; icon: React.ElementType }) {
  const [width, setWidth] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(level), delay)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [level, delay])

  return (
    <div ref={ref} className="group">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold text-foreground">{name}</span>
        </div>
        <span className="text-xs font-mono text-primary">{width}%</span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-1000 ease-out relative"
          style={{ width: `${width}%` }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.2),transparent)] animate-[marquee_2s_linear_infinite]" />
        </div>
      </div>
    </div>
  )
}

export function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 px-8"
      style={{
        background: "linear-gradient(180deg, hsl(0 0% 7%) 0%, hsl(230 50% 12% / 0.3) 50%, hsl(0 0% 7%) 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className={`mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-primary" />
            <span className="text-primary text-sm font-mono font-bold uppercase tracking-widest">About Me</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground text-balance">
            The Developer Behind <span className="text-primary">the Code</span>
          </h2>
        </div>

        {/* Profile Summary */}
        <div className={`bg-card/50 backdrop-blur-sm border border-border rounded-xl p-8 mb-12 transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Hard-working and detail-oriented computer science student with excellent problem-solving skills.
            Looking forward to starting a tech-based startup while gaining experience as a software developer.
            Passionate about learning and possess good communication skills. Currently pursuing BTech in
            Computer Science at Manipal University Jaipur.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education Timeline */}
          <div className={`transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <h3 className="text-2xl font-bold text-foreground mb-8 flex items-center gap-3">
              <GraduationCap className="w-6 h-6 text-primary" />
              Education
            </h3>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 top-2 bottom-2 w-px bg-border" />
              <div className="flex flex-col gap-6">
                {education.map((edu, i) => (
                  <div
                    key={edu.school}
                    className="relative pl-12 group"
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-2.5 top-2 w-3 h-3 rounded-full bg-primary ring-4 ring-background transition-all duration-300 group-hover:ring-primary/20 group-hover:scale-125" />
                    <div className="bg-card border border-border rounded-lg p-5 transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(29,185,84,0.1)]">
                      <div className="flex items-start justify-between mb-1">
                        <h4 className="font-bold text-foreground">{edu.school}</h4>
                        <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded-full">
                          {edu.year}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{edu.degree}</p>
                      <p className="text-sm font-semibold text-primary mt-1">{edu.grade}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className={`transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <h3 className="text-2xl font-bold text-foreground mb-8 flex items-center gap-3">
              <Code className="w-6 h-6 text-primary" />
              Technical Skills
            </h3>
            <div className="flex flex-col gap-5">
              {technicalSkills.map((skill, i) => (
                <AnimatedSkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={i * 200}
                  icon={skill.icon}
                />
              ))}
            </div>

            {/* Soft Skills */}
            <h3 className="text-2xl font-bold text-foreground mt-10 mb-6 flex items-center gap-3">
              <MessageSquare className="w-6 h-6 text-primary" />
              Soft Skills
            </h3>
            <div className="flex flex-wrap gap-3">
              {softSkills.map((skill) => (
                <span
                  key={skill}
                  className="bg-secondary text-foreground px-4 py-2 rounded-full text-sm font-medium border border-border transition-all duration-300 hover:border-primary hover:bg-primary/10 hover:text-primary cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
