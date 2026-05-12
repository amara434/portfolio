import { portfolio } from "@/data/portfolio";

function linkRow(label: string, href: string, display?: string) {
  if (!href) return null;
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
      <span className="text-xs font-medium uppercase tracking-wider text-zinc-500 sm:w-24 shrink-0">
        {label}
      </span>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="break-all text-accent hover:underline"
      >
        {display ?? href}
      </a>
    </div>
  );
}

export function ContactSection() {
  const { contact } = portfolio;
  const hasSocial = Boolean(
    (contact.linkedin && contact.linkedin.trim()) ||
      (contact.github && contact.github.trim()) ||
      (contact.twitter && contact.twitter.trim()),
  );

  return (
    <section id="contact" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-accent">
          Contact
        </h2>
        <p className="mt-4 max-w-xl text-zinc-400">
          I welcome conversations about full stack roles, internships, and project-based work. The
          fastest way to reach me is by email; please include a brief note on timelines and how I
          can help.
          {hasSocial ? " You may also connect via the profiles listed below." : null}
        </p>
        <div className="mt-10 space-y-4 rounded-2xl border border-zinc-800 bg-surface-raised/50 p-6 sm:p-8">
          {linkRow("Email", `mailto:${contact.email}`, contact.email)}
          {contact.phone
            ? linkRow("Phone", `tel:${contact.phone.replace(/\s/g, "")}`, contact.phone)
            : null}
          {contact.location ? (
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
              <span className="text-xs font-medium uppercase tracking-wider text-zinc-500 sm:w-24 shrink-0">
                Location
              </span>
              <span className="text-zinc-200">{contact.location}</span>
            </div>
          ) : null}
          {linkRow("LinkedIn", contact.linkedin?.trim() ?? "")}
          {linkRow("GitHub", contact.github?.trim() ?? "")}
          {contact.twitter?.trim() ? linkRow("X / Twitter", contact.twitter.trim()) : null}
        </div>
      </div>
    </section>
  );
}
