import type { Metadata } from "next";
import Reveal from "@/components/layout/Reveal";
import Button from "@/components/ui/Button";
import DemoButton from "@/components/ui/DemoButton";
import { ROADMAP } from "@/lib/content/roadmap";
import { SITE } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Roadmap",
  description: "What's in progress, planned, and being explored for IgniteAI Studio.",
};

const STATUS_STYLE: Record<string, string> = {
  "In Progress": "bg-brand text-white",
  Planned: "bg-ink text-paper",
  Exploring: "border border-line text-ink-mute",
};

export default function RoadmapPage() {
  return (
    <>
      <section className="ig-container pb-12 pt-6 sm:pb-16 sm:pt-10">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="ig-label justify-center">Roadmap</span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="ig-display mt-6 text-[clamp(34px,6vw,58px)]">What&apos;s coming next</h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="ig-lead mx-auto mt-5 max-w-2xl text-base sm:text-lg">
              Grouped honestly: what&apos;s actively being hardened, what&apos;s committed, and what&apos;s still a
              direction under design — nothing here is a promise of a ship date.
            </p>
          </Reveal>
          <Reveal delay={200} className="mt-8">
            <DemoButton size="lg" />
          </Reveal>
        </div>
      </section>

      <section className="ig-section pt-0">
        <div className="ig-container">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ROADMAP.map((group, i) => (
              <Reveal key={group.status} delay={i * 120}>
                <div className="ig-card flex h-full flex-col p-7">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-tint text-brand">
                      <i className={`bi ${group.icon}`} aria-hidden="true" />
                    </span>
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${STATUS_STYLE[group.status]}`}>{group.status}</span>
                  </div>
                  <p className="mb-6 text-sm leading-relaxed text-ink-mute">{group.blurb}</p>
                  <ul className="space-y-5">
                    {group.items.map((item) => (
                      <li key={item.title} className="border-t border-line-soft pt-5 first:border-0 first:pt-0">
                        <p className="font-semibold text-ink">{item.title}</p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-mute">{item.detail}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200} className="mt-10">
            <div className="rounded-2xl border border-line-soft bg-paper-warm p-6 text-sm leading-relaxed text-ink-mute sm:p-8">
              <p className="mb-2 flex items-center gap-2 font-semibold text-ink">
                <i className="bi bi-info-circle text-brand" aria-hidden="true" /> A deliberate non-goal
              </p>
              <p>
                A global admin dashboard or multi-tenant org view is not on this roadmap by default — IgniteAI Studio is
                built as a single-account-per-user tool, and Observability, documents, and threads stay scoped to the
                signed-in user. A permissioned, shared-workspace mode is listed under Exploring above precisely because
                it has to be designed without breaking that default.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="ig-container pb-24 sm:pb-32">
        <Reveal direction="scale">
          <div className="ig-deep-panel flex flex-col items-center gap-6 p-8 text-center sm:p-14">
            <h2 className="max-w-xl text-[clamp(26px,4.5vw,42px)] font-extrabold leading-tight text-white">
              Have a feature you want prioritized?
            </h2>
            <p className="max-w-lg text-white/70">Open an issue on GitHub, or reach out directly — roadmap input from real usage shapes what ships next.</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <DemoButton size="lg" />
              <Button href={SITE.githubUrl} variant="ghost-deep" size="lg" icon="bi-github">
                Open an issue
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
