import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative isolate flex flex-1 items-center justify-center overflow-hidden px-5 py-24">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.18),transparent_60%)]"
      />
      <div className="text-center">
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-accent">Error 404</p>
        <h1 className="mt-4 bg-gradient-to-b from-foreground to-foreground/30 bg-clip-text text-8xl font-bold tracking-tight text-transparent sm:text-9xl">
          404
        </h1>
        <p className="mx-auto mt-6 max-w-md text-lg text-muted">
          This page does not exist or has moved. Let&apos;s get you back on track.
        </p>
        <Link
          href="/"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
        >
          ← Back to home
        </Link>
      </div>
    </main>
  );
}
