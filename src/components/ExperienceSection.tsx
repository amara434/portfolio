import { portfolio } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 border-b border-zinc-800/60 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-accent">
          Experience
        </h2>
        <ul className="mt-10 space-y-12">
          {portfolio.experience.map((job) => (
            <li
              key={`${job.role}-${job.company}-${job.period}`}
              className="grid gap-4 border-l-2 border-accent/30 pl-6 sm:grid-cols-[1fr,2fr] sm:gap-8 sm:pl-8"
            >
              <div>
                <p className="text-sm text-zinc-500">{job.period}</p>
                <p className="mt-1 font-semibold text-zinc-100">{job.role}</p>
                <p className="text-sm text-accent">{job.company}</p>
              </div>
              <ul className="list-disc space-y-2 pl-4 text-zinc-400 marker:text-accent/60">
                {job.points.map((pt) => (
                  <li key={pt} className="leading-relaxed">
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
