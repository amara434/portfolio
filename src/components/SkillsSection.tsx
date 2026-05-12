import { portfolio } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-24 border-b border-zinc-800/60 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-accent">
          Skills
        </h2>
        <div className="mt-8 flex flex-wrap gap-2">
          {portfolio.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-zinc-700/80 bg-surface-raised px-4 py-2 text-sm text-zinc-200"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
