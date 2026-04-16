"use client";

import { useEffect, useRef } from "react";

const projects = [
  { title: "Neon Requiem", category: "Short Film", color: "#00e5ff" },
  { title: "Amber Silence", category: "Visual Poem", color: "#d4a026" },
  { title: "Ghost Frequency", category: "Experimental", color: "#ff2d7b" },
  { title: "Lunar Drift", category: "Music Video", color: "#00e5ff" },
  { title: "Velvet Horizon", category: "Short Film", color: "#d4a026" },
  { title: "Signal Lost", category: "Visual Essay", color: "#ff2d7b" },
];

function ProjectCard({ project }: { project: (typeof projects)[0] }) {
  return (
    <div
      className="group relative aspect-[16/10] overflow-hidden bg-black/50 border border-white/5 transition-[border-color] duration-500 hover:border-[var(--card-color)]"
      style={{ "--card-color": `${project.color}40` } as React.CSSProperties}
      role="button"
      tabIndex={0}
    >
      {/* Background gradient — CSS hover transition only */}
      <div
        className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
        style={{
          background: `radial-gradient(ellipse at 50% 50%, ${project.color}15 0%, #0a0a0a 70%)`,
        }}
      />

      {/* Play icon — CSS opacity transition */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div
          className="flex h-14 w-14 items-center justify-center rounded-full border"
          style={{ borderColor: project.color }}
        >
          <svg
            width="16"
            height="18"
            viewBox="0 0 16 18"
            fill={project.color}
            className="ml-1"
          >
            <path d="M0 0L16 9L0 18V0Z" />
          </svg>
        </div>
      </div>

      {/* Bottom info */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
        <p
          className="text-[10px] tracking-[0.3em] uppercase mb-1"
          style={{ color: project.color }}
        >
          {project.category}
        </p>
        <h3 className="font-serif text-lg text-foreground/90">
          {project.title}
        </h3>
      </div>
    </div>
  );
}

export default function Showreel() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="showreel-section relative px-6 py-32 sm:px-12 md:px-20"
    >
      <div className="mb-16 text-center opacity-0 translate-y-4 transition-all duration-700 showreel-heading">
        <span className="mb-4 inline-block text-[10px] tracking-[0.5em] uppercase text-cyan/60">
          Selected Works
        </span>
        <h2 className="font-serif text-4xl text-foreground/90 sm:text-5xl">
          Showreel
        </h2>
      </div>

      <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <div
            key={project.title}
            className="showreel-card opacity-0 translate-y-8 transition-all duration-700 ease-out"
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            <ProjectCard project={project} />
          </div>
        ))}
      </div>

      {/* CSS-driven reveal when .is-visible is added */}
      <style>{`
        .showreel-section.is-visible .showreel-heading,
        .showreel-section.is-visible .showreel-card {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
}
