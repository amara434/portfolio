import { portfolio } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-zinc-800/60 bg-grid-fade"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(45,212,191,0.06),transparent_50%)]" />
      <div className="relative mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28">
        <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
          Full-stack portfolio
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl md:text-6xl">
          {portfolio.nameLatin}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-accent sm:text-xl">{portfolio.title}</p>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          {portfolio.tagline}
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-zinc-950 hover:brightness-110 transition-all"
          >
            View projects
          </a>
          <a
            href="#contact"
            className="rounded-full border border-zinc-700 bg-surface-raised/50 px-6 py-3 text-sm font-medium text-zinc-200 hover:border-zinc-500 hover:bg-surface-overlay transition-all"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
