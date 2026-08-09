import type { Metadata } from "next";
import Reveal from "@/components/layout/Reveal";
import Button from "@/components/ui/Button";
import DemoButton from "@/components/ui/DemoButton";
import DashboardMockup from "@/components/mockups/DashboardMockup";
import ChatMockup from "@/components/mockups/ChatMockup";
import ContentGeneratorMockup from "@/components/mockups/ContentGeneratorMockup";
import SettingsMockup from "@/components/mockups/SettingsMockup";
import { HOW_TO_GUIDES } from "@/lib/content/how-to";
import { SITE } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "How to Use",
  description: "Task-oriented, step-by-step guides for every core IgniteAI Studio workflow, from first sign-in to running fully offline.",
};

function renderMockup(kind: string, index: number) {
  if (kind === "chat") return <ChatMockup variant={index % 2 === 0 ? "grounded" : "agent"} />;
  if (kind === "content") return <ContentGeneratorMockup />;
  if (kind === "settings") return <SettingsMockup />;
  return <DashboardMockup />;
}

export default function HowToUsePage() {
  return (
    <>
      <section className="ig-container pb-12 pt-6 sm:pb-16 sm:pt-10">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="ig-label justify-center">How to Use</span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="ig-display mt-6 text-[clamp(34px,6vw,58px)]">From sign-in to your first shipped answer</h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="ig-lead mx-auto mt-5 max-w-2xl text-base sm:text-lg">
              Eight task-oriented guides covering the workflows you&apos;ll actually run — uploading documents, chatting
              in each mode, approving agent actions, generating content, and configuring your own providers.
            </p>
          </Reveal>
          <Reveal delay={200} className="mt-8">
            <DemoButton size="lg" />
          </Reveal>
        </div>
      </section>

      <nav aria-label="Guides" className="ig-container pb-12">
        <Reveal>
          <ul className="flex flex-wrap justify-center gap-2">
            {HOW_TO_GUIDES.map((guide, i) => (
              <li key={guide.slug}>
                <a href={`#${guide.slug}`} className="ig-pill hover:border-brand hover:text-brand">
                  <span className="font-mono text-[10px] text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
                  {guide.title}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </nav>

      {HOW_TO_GUIDES.map((guide, i) => {
        const reverse = i % 2 === 1;
        return (
          <section key={guide.slug} id={guide.slug} className={`ig-section-tight scroll-mt-28 ${reverse ? "bg-paper-warm" : ""}`}>
            <div className="ig-container">
              <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
                <Reveal direction={reverse ? "right" : "left"} className={`lg:sticky lg:top-28 ${reverse ? "lg:order-2" : "lg:order-1"}`}>
                  {renderMockup(guide.mockup, i)}
                </Reveal>
                <div className={reverse ? "lg:order-1" : "lg:order-2"}>
                  <Reveal>
                    <span className="ig-label">Guide {String(i + 1).padStart(2, "0")}</span>
                  </Reveal>
                  <Reveal delay={60}>
                    <div className="mt-4 flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-tint text-brand">
                        <i className={`bi ${guide.icon}`} aria-hidden="true" />
                      </span>
                      <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{guide.title}</h2>
                    </div>
                  </Reveal>
                  <Reveal delay={120}>
                    <p className="ig-lead mt-4 max-w-lg">{guide.summary}</p>
                  </Reveal>
                  <ol className="mt-6">
                    {guide.steps.map((step, j) => (
                      <Reveal key={step.title} delay={140 + j * 60}>
                        <li className="flex gap-4 border-b border-line-soft py-4 last:border-0">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand font-mono text-xs font-bold text-white">
                            {j + 1}
                          </span>
                          <div>
                            <p className="font-semibold text-ink">{step.title}</p>
                            <p className="mt-1 text-sm leading-relaxed text-ink-mute">{step.detail}</p>
                          </div>
                        </li>
                      </Reveal>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <section className="ig-container pb-24 sm:pb-32">
        <Reveal direction="scale">
          <div className="ig-deep-panel flex flex-col items-center gap-6 p-8 text-center sm:p-14">
            <h2 className="max-w-xl text-[clamp(26px,4.5vw,42px)] font-extrabold leading-tight text-white">
              Follow along on the real thing
            </h2>
            <p className="max-w-lg text-white/70">Every step above maps directly onto the live deployment — no setup required to try it.</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <DemoButton size="lg" />
              <Button href={SITE.githubUrl} variant="ghost-deep" size="lg" icon="bi-github">
                Self-host it instead
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
