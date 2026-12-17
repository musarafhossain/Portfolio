import type { ReactNode } from "react";
import AnimatedContent from "@/components/react-bits/AnimatedContent";

export function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mx-auto w-full max-w-6xl px-5 py-20 sm:py-28">
      <AnimatedContent distance={40} duration={0.8} threshold={0.15} tilt={12}>
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      </AnimatedContent>
      <div className="mt-12">{children}</div>
    </section>
  );
}

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <AnimatedContent distance={50} duration={0.9} delay={delay} threshold={0.1} tilt={14} className={className}>
      {children}
    </AnimatedContent>
  );
}
