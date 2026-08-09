import type { Metadata } from "next";
import Reveal from "@/components/layout/Reveal";
import Button from "@/components/ui/Button";
import DemoButton from "@/components/ui/DemoButton";
import { CHANGELOG } from "@/lib/content/changelog";
import { formatDate } from "@/lib/format";
import { SITE } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "What's New",
  description: "The IgniteAI Studio changelog — every version, grouped by date, with exactly what shipped.",
};

export default function WhatsNewPage() {
  return (
    <>
      <section className="ig-container pb-12 pt-6 sm:pb-16 sm:pt-10">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="ig-label justify-center">What&apos;s New</span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="ig-display mt-6 text-[clamp(34px,6vw,58px)]">Built in the open, one spec at a time</h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="ig-lead mx-auto mt-5 max-w-2xl text-base sm:text-lg">
              Every release below maps to a real spec in the repository&apos;s <code className="rounded bg-bone px-1.5 py-0.5 font-mono text-[0.85em]">/specs</code> folder —
              nothing ships without one.
            </p>
          </Reveal>
          <Reveal delay={200} className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <DemoButton size="lg" />
            <Button href={SITE.githubUrl} variant="ghost" size="lg" icon="bi-github">
              View commit history
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="ig-section pt-0">
        <div className="ig-container">
          <div className="relative mx-auto max-w-3xl border-l border-line pl-8 sm:pl-10">
            {CHANGELOG.map((entry, i) => (
              <Reveal key={entry.version} delay={i * 100} className="relative mb-16 last:mb-0">
                <span className="absolute -left-[41px] top-1 flex h-6 w-6 items-center justify-center rounded-full bg-brand text-white ring-4 ring-paper sm:-left-[45px]">
                  <i className="bi bi-check-lg text-xs" aria-hidden="true" />
                </span>
                <div className="mb-3 flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">{entry.version}</span>
                  <span className="ig-meta">{formatDate(entry.date)}</span>
                  {entry.tags.map((tag) => (
                    <span key={tag} className="ig-pill py-0.5 text-[10px]">
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="text-xl font-extrabold tracking-tight text-ink sm:text-2xl">{entry.title}</h2>
                <ul className="mt-4 space-y-2.5">
                  {entry.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-ink-mute">
                      <i className="bi bi-check2 mt-0.5 shrink-0 text-brand" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}

            <Reveal delay={CHANGELOG.length * 100} className="relative">
              <span className="absolute -left-[41px] top-1 flex h-6 w-6 items-center justify-center rounded-full border border-dashed border-ink-faint text-ink-faint ring-4 ring-paper sm:-left-[45px]">
                <i className="bi bi-hourglass-split text-[10px]" aria-hidden="true" />
              </span>
              <p className="ig-meta">What&apos;s next</p>
              <p className="mt-2 text-sm text-ink-mute">
                See the <a href="/roadmap" className="inline-link font-semibold text-brand">Roadmap</a> for what&apos;s in
                progress, planned, and being explored.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="ig-container pb-24 sm:pb-32">
        <Reveal direction="scale">
          <div className="ig-deep-panel flex flex-col items-center gap-6 p-8 text-center sm:p-14">
            <h2 className="max-w-xl text-[clamp(26px,4.5vw,42px)] font-extrabold leading-tight text-white">
              Try the latest build right now
            </h2>
            <p className="max-w-lg text-white/70">The live demo always runs the most recent release described above.</p>
            <DemoButton size="lg" />
          </div>
        </Reveal>
      </section>
    </>
  );
}
