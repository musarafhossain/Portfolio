"use client";

import { useEffect, useRef } from "react";

/**
 * A 3D tag cloud: skill names are spread evenly over a sphere that spins on
 * its own and can be dragged. Plain DOM + rAF (no WebGL) so the text stays
 * crisp, selectable and cheap.
 */
export default function SkillSphere({ names, reduceMotion }: { names: string[]; reduceMotion?: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || names.length === 0) return;

    // Fibonacci sphere: evenly spaced unit vectors.
    const n = names.length;
    const pts = names.map((_, i) => {
      const y = 1 - (i / Math.max(1, n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = Math.PI * (3 - Math.sqrt(5)) * i;
      return [Math.cos(t) * r, y, Math.sin(t) * r];
    });

    let rx = 0.25;
    let ry = 0;
    let vx = reduceMotion ? 0 : 0.0016; // radians per frame
    let vy = reduceMotion ? 0 : 0.0035;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let visible = true;
    let raf = 0;

    const draw = () => {
      const radius = Math.min(wrap.clientWidth, wrap.clientHeight) * 0.42;
      const cx = Math.cos(rx), sx = Math.sin(rx), cy = Math.cos(ry), sy = Math.sin(ry);
      pts.forEach(([x, y, z], i) => {
        const el = itemRefs.current[i];
        if (!el) return;
        // rotate around Y then X
        const x1 = x * cy + z * sy;
        const z1 = -x * sy + z * cy;
        const y2 = y * cx - z1 * sx;
        const z2 = y * sx + z1 * cx;
        const depth = (z2 + 1) / 2; // 0 back .. 1 front
        const scale = 0.6 + depth * 0.65;
        el.style.transform = `translate(-50%, -50%) translate3d(${x1 * radius}px, ${y2 * radius}px, 0) scale(${scale})`;
        el.style.opacity = String(0.25 + depth * 0.75);
        el.style.zIndex = String(Math.round(depth * 100));
        el.style.filter = depth < 0.35 ? "blur(1px)" : "none";
      });
    };

    const tick = () => {
      if (!dragging) {
        rx += vx;
        ry += vy;
        if (!reduceMotion) {
          // ease back towards the idle spin after a fling
          vx += (0.0016 - vx) * 0.02;
          vy += (0.0035 - vy) * 0.02;
        }
      }
      draw();
      raf = visible ? requestAnimationFrame(tick) : 0;
    };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      wrap.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      vy = dx * 0.005;
      vx = -dy * 0.005;
      ry += vy;
      rx += vx;
      draw();
    };
    const onUp = () => {
      dragging = false;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
    });
    io.observe(wrap);

    wrap.addEventListener("pointerdown", onDown);
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerup", onUp);
    wrap.addEventListener("pointercancel", onUp);
    draw();
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      wrap.removeEventListener("pointerdown", onDown);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerup", onUp);
      wrap.removeEventListener("pointercancel", onUp);
    };
  }, [names, reduceMotion]);

  return (
    <div
      ref={wrapRef}
      role="list"
      aria-label="Skills"
      className="relative mx-auto aspect-square w-full max-w-[460px] cursor-grab touch-pan-y select-none active:cursor-grabbing"
    >
      <div className="sphere-core pointer-events-none absolute inset-[22%] rounded-full" aria-hidden />
      {names.map((name, i) => (
        <span
          key={name}
          role="listitem"
          ref={(el) => {
            itemRefs.current[i] = el;
          }}
          className="absolute top-1/2 left-1/2 whitespace-nowrap rounded-full border border-border bg-surface/80 px-3 py-1 text-sm font-medium text-foreground shadow-[0_0_20px_-6px_var(--accent)] backdrop-blur will-change-transform"
        >
          {name}
        </span>
      ))}
    </div>
  );
}
