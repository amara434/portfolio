import { portfolio } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 border-b border-zinc-800/60 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-accent">
          About
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-zinc-300 sm:text-xl">
          {portfolio.about}
        </p>
      </div>
    </section>
  );
}
