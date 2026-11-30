import Link from "next/link";
import { SITE } from "@/lib/site-config";
import DemoButton from "@/components/ui/DemoButton";

const COLUMNS: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "IgniteAI Browser", href: "/browser" },
      { label: "How to Use", href: "/how-to-use" },
      { label: "Docs & Setup", href: "/docs" },
      { label: "Pricing", href: "/pricing" },
      { label: "Live Demo", href: SITE.demoUrl, external: true },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "What's New", href: "/whats-new" },
      { label: "Roadmap", href: "/roadmap" },
      { label: "Contact", href: "/contact" },
      { label: "Source on GitHub", href: SITE.githubUrl, external: true },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line-soft bg-paper">
      <div className="ig-container py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 md:grid-cols-4">
          <div className="sm:col-span-2 md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-ink">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-black">
                <i className="bi bi-fire text-lg text-brand" aria-hidden="true" />
              </span>
              {SITE.name}
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-mute">{SITE.description}</p>
            <DemoButton size="md" className="mt-6" />
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h5 className="ig-meta mb-4 font-bold text-ink-faint">{col.title}</h5>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a href={link.href} target="_blank" rel="noreferrer noopener" className="text-sm text-ink-soft transition-colors hover:text-brand">
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href} className="text-sm text-ink-soft transition-colors hover:text-brand">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center gap-4 border-t border-line-soft pt-8 text-xs uppercase tracking-widest2 text-ink-faint sm:flex-row sm:justify-between">
          <span>&copy; {new Date().getFullYear() > 2000 ? new Date().getFullYear() : 2026} {SITE.name}. Free &amp; open source.</span>
          <div className="flex items-center gap-5">
            <a href={SITE.githubUrl} target="_blank" rel="noreferrer noopener" aria-label="IgniteAI Studio on GitHub" className="text-ink-mute transition-colors hover:text-brand">
              <i className="bi bi-github text-base" aria-hidden="true" />
            </a>
            <a href={`mailto:${SITE.contactEmail}`} aria-label="Email IgniteAI Studio" className="text-ink-mute transition-colors hover:text-brand">
              <i className="bi bi-envelope text-base" aria-hidden="true" />
            </a>
          </div>
        </div>

        <p className="mt-10 select-none text-center text-[13vw] font-black leading-none tracking-tighter text-ink-faint/10 sm:text-[9vw]">
          Ignite<span className="text-brand/20">.</span>
        </p>
      </div>
    </footer>
  );
}
