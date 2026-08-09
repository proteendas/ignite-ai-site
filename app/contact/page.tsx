import type { Metadata } from "next";
import Reveal from "@/components/layout/Reveal";
import ContactForm from "@/components/ui/ContactForm";
import FaqAccordion from "@/components/ui/FaqAccordion";
import DemoButton from "@/components/ui/DemoButton";
import { SITE } from "@/lib/site-config";
import { FAQ } from "@/lib/content/faq";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the IgniteAI Studio team, or find answers in the full FAQ.",
};

export default function ContactPage() {
  return (
    <>
      <section className="ig-container pb-12 pt-6 sm:pb-16 sm:pt-10">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="ig-label justify-center">Contact</span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="ig-display mt-6 text-[clamp(34px,6vw,58px)]">Let&apos;s talk documents, agents, or self-hosting</h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="ig-lead mx-auto mt-5 max-w-2xl text-base sm:text-lg">
              Question about deployment, a bug to report, or a feature you want to see on the roadmap — reach out
              directly or send a message below.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="ig-section pt-0">
        <div className="ig-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
            <Reveal direction="left">
              <div className="ig-card p-7 sm:p-9">
                <h2 className="mb-6 text-xl font-extrabold text-ink">Send a message</h2>
                <ContactForm />
              </div>
            </Reveal>

            <div className="space-y-6">
              <Reveal direction="right">
                <div className="ig-card p-7 sm:p-8">
                  <p className="ig-meta mb-5">Direct contact</p>
                  <ul className="space-y-4">
                    <li>
                      <a href={`mailto:${SITE.contactEmail}`} className="flex items-center gap-3 text-ink transition-colors hover:text-brand">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-tint text-brand">
                          <i className="bi bi-envelope" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block text-sm font-semibold">Email</span>
                          <span className="block text-sm text-ink-mute">{SITE.contactEmail}</span>
                        </span>
                      </a>
                    </li>
                    <li>
                      <a href={SITE.githubUrl} target="_blank" rel="noreferrer noopener" className="flex items-center gap-3 text-ink transition-colors hover:text-brand">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-tint text-brand">
                          <i className="bi bi-github" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block text-sm font-semibold">GitHub</span>
                          <span className="block text-sm text-ink-mute">Issues, discussions, and the full source</span>
                        </span>
                      </a>
                    </li>
                    <li>
                      <a href={SITE.demoUrl} target="_blank" rel="noreferrer noopener" className="flex items-center gap-3 text-ink transition-colors hover:text-brand">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-tint text-brand">
                          <i className="bi bi-play-circle" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block text-sm font-semibold">Live demo</span>
                          <span className="block break-all text-sm text-ink-mute">{SITE.demoUrl}</span>
                        </span>
                      </a>
                    </li>
                  </ul>
                </div>
              </Reveal>

              <Reveal direction="right" delay={100}>
                <div className="ig-card p-7 sm:p-8">
                  <p className="ig-meta mb-5">About the creator</p>
                  <div className="flex items-start gap-4">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-black text-xl font-bold text-brand">
                      {SITE.creator.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                    <div>
                      <p className="font-bold text-ink">{SITE.creator.name}</p>
                      <p className="mb-2 text-xs uppercase tracking-widest2 text-brand">{SITE.creator.role}</p>
                      <p className="text-sm leading-relaxed text-ink-mute">{SITE.creator.bio}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="ig-section scroll-mt-24 bg-paper-warm">
        <div className="ig-container">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <span className="ig-label justify-center">Frequently asked questions</span>
            <h2 className="ig-display mt-6 text-[clamp(28px,4.5vw,44px)]">Setup, privacy, and troubleshooting</h2>
            <p className="ig-lead mx-auto mt-5">Common questions about running IgniteAI Studio yourself.</p>
          </Reveal>
          <Reveal delay={100} className="mx-auto max-w-3xl">
            <FaqAccordion items={FAQ} />
          </Reveal>
        </div>
      </section>

      <section className="ig-container pb-24 pt-16 sm:pb-32">
        <Reveal direction="scale">
          <div className="ig-deep-panel flex flex-col items-center gap-6 p-8 text-center sm:p-14">
            <h2 className="max-w-xl text-[clamp(26px,4.5vw,42px)] font-extrabold leading-tight text-white">
              Still easier to just try it
            </h2>
            <DemoButton size="lg" />
          </div>
        </Reveal>
      </section>
    </>
  );
}
