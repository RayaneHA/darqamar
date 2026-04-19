"use client";

import { useEffect, useRef } from "react";

const lines = [
  { text: "I grew up between three worlds.", style: "italic" },
  null, // spacer
  {
    text: "Algiers gave me the light.",
    style: "accent-amber",
  },
  {
    text: "The white walls, the Mediterranean glare, the stories my family told in rooms where the sun never stopped pouring in. That\u2019s where I learned to feel before I could name what I was feeling, and that raw emotion is the only thing worth putting on screen.",
  },
  null,
  {
    text: "Paris gave me the eye.",
    style: "accent-cyan",
  },
  {
    text: "The obsession with beauty, the refusal of anything less. A city that demands precision in every line, every shadow, every silence. Paris taught me that if it isn\u2019t beautiful, it isn\u2019t finished.",
  },
  null,
  {
    text: "Los Angeles gave me the scale.",
    style: "accent-rose",
  },
  {
    text: "The ambition to think bigger than what\u2019s in front of you. The belief that if you can see it in your head, it exists somewhere already.",
  },
  null,
  { text: "I never had a camera crew.", style: "dim" },
  { text: "I never had a budget.", style: "dim" },
  { text: "I never had a studio.", style: "dim" },
  null,
  {
    text: "I had a vision and a machine that listened.",
    style: "accent-amber bold",
  },
  null,
  {
    text: "AI didn\u2019t replace my creativity. It removed the wall between what I feel and what you see.",
  },
  null,
  { text: "Every frame you watch was born in my mind first.", style: "italic" },
  null,
  {
    text: "This is Qamar Pictures. The house of the moon.",
    style: "accent-cyan bold",
  },
  null,
  {
    text: "We make films from memory, emotion, and light \u2014 exactly as they were meant to be told.",
    style: "closing",
  },
];

function lineClassName(style?: string) {
  const base =
    "text-lg leading-relaxed sm:text-xl md:text-2xl md:leading-relaxed font-light";
  if (!style) return `${base} text-foreground/70`;

  const classes = [base];
  if (style.includes("accent-amber")) classes.push("text-amber");
  else if (style.includes("accent-cyan")) classes.push("text-cyan");
  else if (style.includes("accent-rose")) classes.push("text-rose");
  else if (style.includes("dim")) classes.push("text-foreground/40");
  else if (style.includes("closing")) classes.push("text-foreground/80");
  else classes.push("text-foreground/70");

  if (style.includes("italic")) classes.push("italic");
  if (style.includes("bold")) classes.push("font-normal");

  return classes.join(" ");
}

export default function Manifesto() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const elements = container.querySelectorAll<HTMLElement>(".manifesto-line");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.opacity = "1";
            (entry.target as HTMLElement).style.transform = "translateY(0)";
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative px-6 py-32 sm:py-40">
      {/* Subtle horizontal rule */}
      <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-amber/10 to-transparent" />

      <div ref={containerRef} className="mx-auto max-w-2xl">
        <span
          className="manifesto-line mb-12 inline-block text-[10px] tracking-[0.5em] uppercase text-cyan/60 opacity-0 translate-y-3 transition-all duration-1000 ease-out"
        >
          Manifesto
        </span>

        {lines.map((line, i) => {
          if (line === null) {
            return <div key={`spacer-${i}`} className="h-8 sm:h-12" />;
          }

          return (
            <p
              key={i}
              className={`manifesto-line opacity-0 translate-y-3 transition-all duration-1000 ease-out ${lineClassName(line.style)}`}
              style={{ transitionDelay: "100ms" }}
            >
              {line.text}
            </p>
          );
        })}
      </div>
    </section>
  );
}
