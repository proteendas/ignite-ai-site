import type { Metadata } from "next";
import Reveal from "@/components/layout/Reveal";
import Button from "@/components/ui/Button";
import DemoButton from "@/components/ui/DemoButton";
import FaqAccordion from "@/components/ui/FaqAccordion";
import { SITE } from "@/lib/site-config";
import { FAQ } from "@/lib/content/faq";

export const metadata: Metadata = {
  title: "Pricing",
  description: "IgniteAI Studio is free and open source, self-hosted, bring-your-own-key. Here's exactly what that means for cost.",
};

const INCLUDED = [
  "Grounded RAG chat with citations, on unlimited documents",
  "Grounded / General / Agent modes, with full mode badges",
  "Human-in-the-loop agent tools (GitHub, Gmail) and the Agent Activity Log",
  "Content Generator with batch multi-channel generation and export",
  "All 12 chat providers plus fully offline Ollama, with automatic failover",
  "Dashboard, per-user Observability, and usage/cost tracking",
  "AES-256-GCM encrypted API keys and connections",
  "Docker Compose deployment, including a production Caddy overlay",
];

const PAY_FOR = [
  { label: "Your chosen LLM provider's API usage", detail: "Several (Groq for chat, Google Gemini for embeddings) have workable free tiers on their own." },
  { label: "The server you run it on", detail: "A small VM (like the EC2 instance behind the live demo) or your own hardware — your call." },
  { label: "Nothing else", detail: "No seat licenses, no feature gates, no usage-based fee to IgniteAI Studio itself." },
];

const PRICING_FAQ = FAQ.filter((f) =>
  ["Is IgniteAI Studio really free?", "Which AI providers are supported?", "What if I don't want to use a cloud LLM at all?", "How do I get it running?"].includes(f.question)
);

export default function PricingPage() {
  return (
    <>
      <section className="ig-container pb-12 pt-6 sm:pb-16 sm:pt-10">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="ig-label justify-center">Pricing</span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="ig-display mt-6 text-[clamp(34px,6vw,58px)]">Free, because it&apos;s yours to run</h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="ig-lead mx-auto mt-5 max-w-2xl text-base sm:text-lg">
              As of today, IgniteAI Studio is free and open source. There&apos;s no license fee, no seat pricing, and no
              usage-based charge from us — the only variable cost is whatever your chosen LLM provider bills you.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="ig-section pt-0">
        <div className="ig-container">
          <Reveal direction="scale">
            <div className="ig-deep-panel mx-auto max-w-3xl p-8 sm:p-12">
              <div className="flex flex-col items-center text-center">
                <span className="ig-pill mb-6 !border-white/15 !bg-white/[0.06] !text-white/70">Self-hosted &middot; BYOK</span>
                <p className="text-6xl font-extrabold text-white sm:text-7xl">
                  $0<span className="text-2xl font-semibold text-white/50">/forever</span>
                </p>
                <p className="mt-4 max-w-md text-sm text-white/70">
                  Run it on your own machine, your own VM, or a box like the one behind the live demo below.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <DemoButton size="lg" />
                  <Button href={SITE.githubUrl} variant="ghost-deep" size="lg" icon="bi-github">
                    Get the source
                  </Button>
                </div>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-8 sm:grid-cols-2">
                {INCLUDED.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-white/80">
                    <i className="bi bi-check-circle-fill mt-0.5 shrink-0 text-brand-soft" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="mx-auto mt-10 max-w-3xl">
            <div className="ig-card p-7 sm:p-9">
              <h2 className="mb-6 text-xl font-extrabold text-ink">What you actually pay for</h2>
              <div className="space-y-5">
                {PAY_FOR.map((row) => (
                  <div key={row.label} className="flex gap-3 border-b border-line-soft pb-5 last:border-0 last:pb-0">
                    <i className="bi bi-arrow-right-short mt-1 shrink-0 text-brand" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-ink">{row.label}</p>
                      <p className="mt-1 text-sm leading-relaxed text-ink-mute">{row.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="ig-section bg-paper-warm pt-0">
        <div className="ig-container">
          <Reveal className="mx-auto mb-10 max-w-xl text-center">
            <span className="ig-label justify-center">Pricing FAQ</span>
            <h2 className="ig-display mt-6 text-[clamp(26px,4vw,38px)]">Before you spin it up</h2>
          </Reveal>
          <Reveal delay={100} className="mx-auto max-w-3xl">
            <FaqAccordion items={PRICING_FAQ} />
          </Reveal>
        </div>
      </section>

      <section className="ig-container pb-24 pt-16 sm:pb-32">
        <Reveal direction="scale">
          <div className="ig-deep-panel flex flex-col items-center gap-6 p-8 text-center sm:p-14">
            <h2 className="max-w-xl text-[clamp(26px,4.5vw,42px)] font-extrabold leading-tight text-white">
              No credit card. No trial clock. Just run it.
            </h2>
            <DemoButton size="lg" />
          </div>
        </Reveal>
      </section>
    </>
  );
}
