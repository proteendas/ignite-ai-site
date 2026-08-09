import Link from "next/link";
import Reveal from "@/components/layout/Reveal";
import Button from "@/components/ui/Button";
import DemoButton from "@/components/ui/DemoButton";
import Marquee from "@/components/ui/Marquee";
import FeatureCard from "@/components/ui/FeatureCard";
import FaqAccordion from "@/components/ui/FaqAccordion";
import ChatMockup from "@/components/mockups/ChatMockup";
import PillarTabs from "@/components/sections/PillarTabs";
import StepShowcase from "@/components/sections/StepShowcase";
import MockupDock from "@/components/sections/MockupDock";
import { SITE } from "@/lib/site-config";
import { FEATURES } from "@/lib/content/features";
import { FAQ } from "@/lib/content/faq";

const PROVIDERS = [
  "Groq",
  "OpenAI",
  "Azure OpenAI",
  "Mistral",
  "Cerebras",
  "OpenRouter",
  "Together",
  "GitHub Models",
  "Google Gemini",
  "Cohere",
  "HuggingFace",
  "Cloudflare Workers AI",
  "Ollama (local)",
];

const TEASER_FEATURES = FEATURES.filter((f) =>
  ["grounded-rag-chat", "agentic-hitl", "content-generator", "provider-agnostic-byok"].includes(f.slug)
);

const TESTIMONIALS = [
  {
    quote:
      "Grounded mode changed how our team trusts AI answers — every claim traces back to a chunk we can open ourselves.",
    role: "Platform engineer, early adopter",
  },
  {
    quote: "The approval card before every agent action is the difference between a demo toy and something I'll run in production.",
    role: "Solo founder, self-hosting on a single EC2 box",
  },
  {
    quote: "Bring-your-own-key across twelve providers meant we never had to wait on a vendor's roadmap to switch models.",
    role: "Indie developer",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="ig-container pb-16 pt-6 sm:pb-24 sm:pt-10">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Reveal>
            <span className="ig-label">Self-hosted &middot; Provider-agnostic &middot; Open</span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="ig-display mt-6 text-[clamp(36px,7vw,72px)]">
              One studio. Every answer, <span className="text-brand">grounded</span> in your own documents.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="ig-lead mt-6 max-w-2xl text-base sm:text-lg">{SITE.description}</p>
          </Reveal>
          <Reveal delay={240} className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <DemoButton size="lg" />
            <Button href={SITE.githubUrl} variant="ghost" size="lg" icon="bi-github">
              View on GitHub
            </Button>
          </Reveal>
          <Reveal delay={320} className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {SITE.stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-xl font-extrabold text-ink sm:text-2xl">
                  {stat.value}
                  <span className="text-brand">{stat.suffix}</span>
                </p>
                <p className="ig-meta">{stat.label}</p>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal delay={360} className="mx-auto mt-14 max-w-4xl">
          <ChatMockup variant="grounded" />
        </Reveal>
      </section>

      {/* Provider marquee */}
      <section className="ig-section-tight border-y border-line-soft bg-paper-warm">
        <div className="ig-container">
          <Reveal className="mb-8 text-center">
            <p className="ig-meta">One studio, twelve chat providers, plus fully offline</p>
          </Reveal>
        </div>
        <Reveal delay={80}>
          <Marquee items={PROVIDERS} />
        </Reveal>
      </section>

      {/* Value prop / pillars */}
      <section className="ig-section">
        <div className="ig-container">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <Reveal>
              <span className="ig-label justify-center">Why IgniteAI Studio</span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="ig-display mt-6 text-[clamp(30px,4.5vw,48px)]">
                Built so trust doesn&apos;t depend on <span className="ig-accent-italic">faith</span>
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="ig-lead mx-auto mt-5">
                Three decisions run through every part of the product: retrieval is enforced, actions are approved, and no
                single vendor owns the model underneath.
              </p>
            </Reveal>
          </div>
          <Reveal delay={100} direction="scale">
            <PillarTabs />
          </Reveal>
        </div>
      </section>

      {/* Step showcase */}
      <section className="ig-section bg-paper-warm">
        <div className="ig-container">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <Reveal>
              <span className="ig-label justify-center">How it flows</span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="ig-display mt-6 text-[clamp(30px,4.5vw,48px)]">From upload to shipped answer</h2>
            </Reveal>
          </div>
          <Reveal delay={100} direction="scale">
            <StepShowcase />
          </Reveal>
        </div>
      </section>

      {/* Mockup dock — explore every screen */}
      <section className="ig-section">
        <div className="ig-container">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <Reveal>
              <span className="ig-label justify-center">Inside the studio</span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="ig-display mt-6 text-[clamp(28px,4vw,44px)]">Every screen, stylized from the real thing</h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="ig-lead mx-auto mt-5">
                These are illustrative recreations of the actual IgniteAI Studio interface — tap a screen to switch, or open
                the live demo for the real thing.
              </p>
            </Reveal>
          </div>
          <Reveal delay={120} direction="scale">
            <MockupDock />
          </Reveal>
        </div>
      </section>

      {/* Feature teaser */}
      <section className="ig-section">
        <div className="ig-container">
          <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <Reveal>
                <span className="ig-label">Key highlights</span>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="ig-display mt-6 max-w-lg text-[clamp(28px,4vw,44px)]">A studio, not a single feature</h2>
              </Reveal>
            </div>
            <Reveal delay={120}>
              <Button href="/features" variant="ghost" iconTrailing="bi-arrow-right">
                Explore all features
              </Button>
            </Reveal>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {TEASER_FEATURES.map((feature, i) => (
              <Reveal key={feature.slug} delay={i * 80}>
                <FeatureCard feature={feature} index={FEATURES.findIndex((f) => f.slug === feature.slug)} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats dark panel */}
      <section className="ig-container">
        <Reveal direction="scale">
          <div className="ig-deep-panel p-6 sm:p-10 lg:p-14">
            <p className="ig-meta mb-4 !text-white/50">By the numbers</p>
            <h2 className="mb-10 max-w-xl text-[clamp(28px,4vw,42px)] font-extrabold leading-tight text-white">
              The self-hosted studio, quantified
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl bg-white/[0.06] p-6">
                <p className="text-3xl font-extrabold text-brand-soft">12+</p>
                <p className="mt-2 text-sm text-white/70">LLM providers behind one adapter, with automatic failover</p>
              </div>
              <div className="rounded-2xl bg-white/[0.06] p-6">
                <p className="text-3xl font-extrabold text-brand-soft">6</p>
                <p className="mt-2 text-sm text-white/70">Max ReAct steps per agent turn — bounded, never runaway</p>
              </div>
              <div className="rounded-2xl bg-white/[0.06] p-6">
                <p className="text-3xl font-extrabold text-brand-soft">AES-256</p>
                <p className="mt-2 text-sm text-white/70">Encryption at rest for every API key and connection</p>
              </div>
              <div className="rounded-2xl bg-brand p-6">
                <p className="text-3xl font-extrabold text-white">$0</p>
                <p className="mt-2 text-sm text-white/85">License cost — free and open, self-hosted on your infrastructure</p>
              </div>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <DemoButton size="md" />
              <Button href={SITE.githubUrl} variant="ghost-deep" size="md" icon="bi-github">
                Star on GitHub
              </Button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Social proof placeholder */}
      <section className="ig-section">
        <div className="ig-container">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <Reveal>
              <span className="ig-label justify-center">Early feedback</span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="ig-display mt-6 text-[clamp(28px,4vw,44px)]">What builders are noticing</h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="ig-lead mx-auto mt-5">
                IgniteAI Studio is young and building in the open — here&apos;s the kind of feedback shaping the roadmap.
              </p>
            </Reveal>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.role} delay={i * 100}>
                <div className="ig-card flex h-full flex-col p-7">
                  <i className="bi bi-quote mb-4 text-3xl text-brand" aria-hidden="true" />
                  <p className="flex-1 text-sm leading-relaxed text-ink-soft">&ldquo;{t.quote}&rdquo;</p>
                  <p className="ig-meta mt-5">{t.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ (condensed) */}
      <section className="ig-section bg-paper-warm">
        <div className="ig-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div>
              <Reveal>
                <span className="ig-label">Frequently asked</span>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="ig-display mt-6 text-[clamp(28px,4.5vw,44px)]">Quick answers before you self-host</h2>
              </Reveal>
              <Reveal delay={140} className="mt-6">
                <p className="ig-lead">The full list — setup, data privacy, and troubleshooting — lives on the Contact page.</p>
                <Button href="/contact" variant="ghost" className="mt-5" iconTrailing="bi-arrow-right">
                  View all FAQs
                </Button>
              </Reveal>
            </div>
            <Reveal delay={100}>
              <FaqAccordion items={FAQ.slice(0, 5)} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="ig-container pb-24 sm:pb-32">
        <Reveal direction="scale">
          <div className="ig-deep-panel flex flex-col items-center gap-6 p-8 text-center sm:p-14">
            <h2 className="max-w-2xl text-[clamp(28px,5vw,48px)] font-extrabold leading-tight text-white">
              Point it at your documents. Keep the infrastructure yours.
            </h2>
            <p className="max-w-xl text-white/70">
              Try the live deployment now, or clone the repo and run it on your own box in minutes.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <DemoButton size="lg" />
              <Button href={SITE.githubUrl} variant="ghost-deep" size="lg" icon="bi-github">
                Get the source
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
