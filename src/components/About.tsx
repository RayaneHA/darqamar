"use client";

import { useEffect, useRef } from "react";

export default function About() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="about-section relative flex min-h-[60vh] items-center justify-center px-6 py-32"
    >
      <div className="absolute right-1/4 top-1/2 h-48 w-48 rounded-full bg-rose/5 blur-[80px]" />

      <div className="max-w-2xl text-center">
        <span className="about-el mb-6 inline-block text-[10px] tracking-[0.5em] uppercase text-amber/60 opacity-0 transition-opacity duration-700">
          About
        </span>

        <p className="about-el text-lg leading-relaxed text-foreground/70 font-light sm:text-xl opacity-0 translate-y-4 transition-all duration-700 delay-200">
          Qamar Pictures is the vision of a filmmaker who believes that{" "}
          <span className="text-foreground/90">
            artificial intelligence is not replacing cinema
          </span>{" "}
          — it&apos;s revealing new dimensions of it. Based between dreams and
          algorithms, the studio crafts{" "}
          <span className="text-amber">narratives born from code</span>,
          shaped by emotion.
        </p>

        <div className="about-el mx-auto mt-10 h-px w-12 bg-gradient-to-r from-transparent via-amber/30 to-transparent opacity-0 scale-x-0 transition-all duration-1000 delay-500" />
      </div>

      <style>{`
        .about-section.is-visible .about-el {
          opacity: 1;
          transform: translateY(0) scaleX(1);
        }
      `}</style>
    </section>
  );
}
