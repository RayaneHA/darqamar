"use client";

import { useEffect, useRef } from "react";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = ref.current;
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          footer.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={ref}
      className="footer-section relative border-t border-white/5 px-6 py-20"
    >
      <div className="footer-el mx-auto flex max-w-4xl flex-col items-center gap-10 opacity-0 transition-opacity duration-700">
        <h2 className="font-serif text-2xl tracking-[0.2em] text-foreground/40">
          QAMAR PICTURES
        </h2>

        <div className="flex items-center gap-8">
          <a
            href="https://instagram.com/darqamar"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 text-sm tracking-wider text-foreground/40 transition-colors hover:text-rose"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            Instagram
          </a>

          <span className="text-foreground/10">|</span>

          <a
            href="mailto:contact@darqamar.com"
            className="text-sm tracking-wider text-foreground/40 transition-colors hover:text-cyan"
          >
            contact@darqamar.com
          </a>
        </div>

        <p className="text-[11px] tracking-wider text-foreground/20">
          &copy; {new Date().getFullYear()} Qamar Pictures. All rights reserved.
        </p>
      </div>

      <style>{`
        .footer-section.is-visible .footer-el {
          opacity: 1;
        }
      `}</style>
    </footer>
  );
}
