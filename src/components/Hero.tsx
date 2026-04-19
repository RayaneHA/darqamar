"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex h-screen w-full items-center justify-center overflow-hidden">
      {/* Background — static, no repaints */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a12] to-black" />
      <div className="absolute top-1/4 left-1/3 h-96 w-96 rounded-full bg-cyan/5 blur-[128px]" />
      <div className="absolute bottom-1/4 right-1/3 h-72 w-72 rounded-full bg-rose/5 blur-[100px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-amber/5 blur-[80px]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.7)_100%)]" />

      {/* Content — one-shot entrance, no ongoing animation */}
      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="mx-auto mb-8 h-px w-24 bg-gradient-to-r from-transparent via-amber to-transparent" />

          <h1 className="font-serif text-6xl tracking-[0.3em] text-foreground sm:text-8xl md:text-9xl">
            <span className="bg-gradient-to-b from-white via-foreground to-amber/60 bg-clip-text text-transparent">
              QAMAR PICTURES
            </span>
          </h1>

          <motion.p
            className="mt-6 text-sm tracking-[0.5em] uppercase text-cyan/80 font-light sm:text-base"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.6 }}
          >
            AI Cinema
          </motion.p>

          <div className="mx-auto mt-8 h-px w-24 bg-gradient-to-r from-transparent via-amber to-transparent" />
        </motion.div>

        {/* Scroll indicator — pure CSS animation, no JS */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
          <div className="scroll-bob flex flex-col items-center gap-2">
            <span className="text-[10px] tracking-[0.3em] uppercase text-foreground/30">
              Scroll
            </span>
            <div className="h-8 w-px bg-gradient-to-b from-amber/50 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
