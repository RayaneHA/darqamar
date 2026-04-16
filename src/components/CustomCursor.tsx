"use client";

import { useEffect, useRef, useCallback } from "react";

export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const hovering = useRef(false);
  const visible = useRef(false);
  const raf = useRef<number>(0);

  const tick = useCallback(() => {
    // Lerp the ring toward the actual position
    ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.15;
    ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.15;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (ring && dot) {
      const size = hovering.current ? 48 : 32;
      const half = size / 2;
      ring.style.transform = `translate3d(${ringPos.current.x - half}px,${ringPos.current.y - half}px,0)`;
      ring.style.width = ring.style.height = `${size}px`;
      ring.style.borderColor = hovering.current ? "#ff2d7b" : "#00e5ff";
      ring.style.opacity = visible.current ? "1" : "0";

      dot.style.transform = `translate3d(${pos.current.x - 3}px,${pos.current.y - 3}px,0)`;
      dot.style.opacity = visible.current ? "1" : "0";
    }

    raf.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    // Skip on touch devices
    if ("ontouchstart" in window) return;

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      visible.current = true;
    };
    const onOver = (e: MouseEvent) => {
      hovering.current = !!(e.target as HTMLElement).closest(
        "a, button, [role='button']"
      );
    };
    const onLeave = () => {
      visible.current = false;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    raf.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf.current);
    };
  }, [tick]);

  return (
    <>
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[9999] pointer-events-none rounded-full border mix-blend-difference will-change-transform"
        style={{ opacity: 0, transition: "width .15s,height .15s,border-color .15s" }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9999] pointer-events-none rounded-full bg-amber will-change-transform"
        style={{ width: 6, height: 6, opacity: 0 }}
      />
    </>
  );
}
