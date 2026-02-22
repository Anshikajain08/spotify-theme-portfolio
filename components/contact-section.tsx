"use client"

import { useEffect, useRef, useState } from "react"
import { MapPin, Phone, Mail, Linkedin, Github, ExternalLink, Heart, Briefcase } from "lucide-react"

export function ContactSection() {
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
      id="contact"
      ref={sectionRef}
      className="relative py-24 px-8"
      style={{
        background: "linear-gradient(180deg, hsl(0 0% 7%) 0%, hsl(0 60% 15% / 0.3) 50%, hsl(0 0% 7%) 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className={`mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-primary" />
            <span className="text-primary text-sm font-mono font-bold uppercase tracking-widest">Contact</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground text-balance">
            {"Let's"} <span className="text-primary">Connect</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className={`transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              {"I'm"} always excited to connect with fellow developers, tech enthusiasts, and potential collaborators.
              Feel free to reach out for opportunities, collaborations, or just a friendly chat about technology!
            </p>

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4 bg-card border border-border rounded-xl p-5 transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(29,185,84,0.1)] group">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">Phone</p>
                  <p className="text-foreground font-semibold">7755892929</p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-card border border-border rounded-xl p-5 transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(29,185,84,0.1)] group">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">Location</p>
                  <p className="text-foreground font-semibold">Manipal University, Jaipur</p>
                </div>
              </div>

              <a
                href="https://www.linkedin.com/in/anshika-jain-90b635378"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-card border border-border rounded-xl p-5 transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(29,185,84,0.1)] group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Linkedin className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">LinkedIn</p>
                  <p className="text-foreground font-semibold">Anshika Jain</p>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>
            </div>
          </div>

          {/* Professional Reference */}
          <div className={`transition-all duration-700 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
              <Briefcase className="w-6 h-6 text-primary" />
              Professional Reference
            </h3>

            <div className="bg-card border border-border rounded-xl p-8 transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(29,185,84,0.1)]">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-xl shrink-0">
                  D
                </div>
                <div>
                  <h4 className="text-xl font-bold text-foreground">Drishika Jain</h4>
                  <p className="text-primary font-semibold text-sm">Software Engineer at Atlassian</p>
                </div>
              </div>
              <div className="flex flex-col gap-3 pl-[4.5rem]">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">drishika.jain01@gmail.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">7388988822</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <h3 className="text-2xl font-bold text-foreground mt-10 mb-6 flex items-center gap-3">
              <Heart className="w-6 h-6 text-primary" />
              Follow Me
            </h3>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Linkedin, name: "LinkedIn", url: "https://www.linkedin.com/in/anshika-jain-90b635378", color: "hover:border-[#0A66C2]" },
                { icon: Github, name: "GitHub", url: "https://github.com/Anshikajain08", color: "hover:border-foreground" },
              ].map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-3 bg-card border border-border rounded-xl p-5 transition-all duration-300 hover:shadow-[0_0_20px_rgba(29,185,84,0.1)] hover:-translate-y-1 ${social.color}`}
                  >
                    <Icon className="w-6 h-6 text-primary" />
                    <span className="font-semibold text-foreground">{social.name}</span>
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
