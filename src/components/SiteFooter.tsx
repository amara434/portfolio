import { portfolio } from "@/data/portfolio";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-zinc-800/80 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 text-sm text-zinc-500 sm:flex-row sm:px-6">
        <p>
          © {year} {portfolio.nameLatin}. All rights reserved.
        </p>
        <p className="text-center sm:text-right">
          {portfolio.title} · {portfolio.contact.location}
        </p>
      </div>
    </footer>
  );
}
