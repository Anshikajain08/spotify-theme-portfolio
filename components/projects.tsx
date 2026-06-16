"use client";

import { useEffect, useRef, useState } from "react";
import { FolderGit2, ExternalLink } from "lucide-react";

const projects = [
  {
    name: "RepoVeal",
    description: "An AI-driven developer onboarding platform that accelerates repository mastery by automating architectural synthesis, identifying critical entry points, proactively mitigating technical risks, and powering a context-aware query engine for real-time codebase exploration.",
    tech: ["Next.js", "OpenAI API", "LangChain", "Vector DB"],
    color: "from-[#0d9488]/20 to-[#14b8a6]/20",
    link: "https://celadon-sherbet-cafb82.netlify.app/",
    github: "#"
  },
  {
    name: "WanderLust",
    description: "A comprehensive full-stack travel booking web application featuring secure user authentication, property listings, map integration, and CRUD functionality for booking management. Developed as a core CSE 2nd-year engineering project.",
    tech: ["Node.js", "Express", "MongoDB", "Vanilla JS"],
    color: "from-[#f97316]/20 to-[#fb923c]/20",
    link: "#",
    github: "#"
  },
  {
    name: "AI News Dashboard",
    description: "A dynamic, real-time news aggregator platform that utilizes AI to fetch, categorize, and summarize the latest updates in the AI/ML landscape, providing users with a streamlined and intuitive reading experience.",
    tech: ["React", "API Integration", "Tailwind CSS", "Vercel"],
    link: "https://ai-news-dashboard-chi.vercel.app/",
    color: "from-[#6366f1]/20 to-[#a855f7]/20",
    github: "#"
  },
  {
    name: "Leafline",
    description: "A civic engagement platform that bridges citizens and local government by streamlining issue reporting. Enhanced reporting accuracy through the integration of the national DIGIPIN grid system, enabling hyper-precise, 4-meter resolution incident mapping and automating geolocation-based ticket routing to relevant municipal authorities.",
    tech: ["React", "Node.js", "DIGIPIN API", "MongoDB", "Maps API"],
    color: "from-[#3b82f6]/20 to-[#1d4ed8]/20",
    link: "https://leaf-line-ivory.vercel.app/",
    github: "#"
  },
];

export function ProjectSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, { threshold: 0.1 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="py-24 px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className={`mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-primary" />
            <span className="text-primary text-sm font-mono font-bold uppercase tracking-widest">Projects</span>
          </div>
          <h2 className="text-4xl font-bold text-foreground">Featured <span className="text-primary">Work</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj, i) => {
            const href = proj.link || proj.github || "#"
            return (
              <a
                key={proj.name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative block bg-card border border-border rounded-xl p-6 transition-all duration-500 hover:border-primary/50 hover:-translate-y-2 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${i * 200}ms` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${proj.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl`} />

                <div className="relative flex flex-col h-full">
                  <FolderGit2 className="w-8 h-8 text-primary mb-4" />
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{proj.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-grow">{proj.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {proj.tech.map(t => (
                      <span key={t} className="text-[10px] font-mono text-foreground/70 bg-muted px-2 py-1 rounded border border-border">{t}</span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <span className="text-muted-foreground transition-colors opacity-80 group-hover:text-primary">
                      <ExternalLink size={18} />
                    </span>
                  </div>
                </div>
              </a>
            )
          })}
        </div>
      </div>
        <div className="max-w-6xl mx-auto mt-8">
          <p className="text-center text-sm text-muted-foreground">
            For other projects, visit my{' '}
            <a
              href="https://github.com/Anshikajain08"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold"
            >
              GitHub
            </a>
            .
          </p>
        </div>
      </section>
  );
}