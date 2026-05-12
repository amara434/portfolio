import { portfolio } from "@/data/portfolio";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 border-b border-zinc-800/60 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-accent">
          Projects
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {portfolio.projects.map((p) => (
            <article
              key={p.name}
              className="group flex flex-col rounded-2xl border border-zinc-800 bg-surface-raised/40 p-6 shadow-lg shadow-black/20 transition-all hover:border-accent/40 hover:bg-surface-overlay/60"
            >
              <h3 className="text-lg font-semibold text-zinc-100">{p.name}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
                {p.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-zinc-900 px-2 py-0.5 text-xs text-zinc-400"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {p.link ? (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-accent hover:underline"
                  >
                    Live demo
                  </a>
                ) : null}
                {p.repo ? (
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-zinc-400 hover:text-zinc-200"
                  >
                    Source
                  </a>
                ) : null}
                {!p.link && !p.repo ? (
                  <span className="text-xs text-zinc-500">
                    Live URL or repository available on request.
                  </span>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
