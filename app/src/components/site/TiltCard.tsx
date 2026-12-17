"use client";

import { useRef, type ReactNode } from "react";

/**
 * Tilts its child in 3D towards the pointer, with a soft glare that follows
 * it. Does nothing on touch devices or when the user prefers reduced motion.
 */
export function TiltCard({ children, max = 10, className = "" }: { children: ReactNode; max?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const canTilt = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || !canTilt()) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - py) * max * 2}deg`);
    el.style.setProperty("--ry", `${(px - 0.5) * max * 2}deg`);
    el.style.setProperty("--gx", `${px * 100}%`);
    el.style.setProperty("--gy", `${py * 100}%`);
    el.dataset.active = "true";
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    delete el.dataset.active;
  };

  return (
    <div className={`tilt-wrap h-full ${className}`}>
      <div ref={ref} className="tilt-card relative h-full" onPointerMove={onMove} onPointerLeave={onLeave}>
        {children}
        <div className="tilt-glare pointer-events-none absolute inset-0 rounded-[inherit]" aria-hidden />
      </div>
    </div>
  );
}
