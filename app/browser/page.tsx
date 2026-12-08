/* eslint-disable @next/next/no-img-element -- static product screenshots */
import type { Metadata } from "next";
import Reveal from "@/components/layout/Reveal";
import Button from "@/components/ui/Button";
import DownloadButton from "@/components/ui/DownloadButton";
import FaqAccordion from "@/components/ui/FaqAccordion";
import Marquee from "@/components/ui/Marquee";
import BrowserShowcase from "@/components/sections/BrowserShowcase";
import { AGENT_STEPS, BROWSER_FAQ, BROWSER_FEATURES, BROWSER_PROVIDERS, SYNC_ITEMS } from "@/lib/content/browser";
import { BROWSER_DOWNLOADS, CHROMIUM_VERSION, RELEASES_URL } from "@/lib/downloads";
import { SITE } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "IgniteAI Browser",
  description:
    "A Chromium-based AI browser for IgniteAI Studio: every new tab is a chat with sourced answers, an assistant that can act on pages, any local or cloud AI, and sync with your IgniteAI account.",
};

export default function BrowserPage() {
  const anyDownload = BROWSER_DOWNLOADS.some((d) => d.url);

  return (
    <>
      {/* Hero */}
      <section className="ig-container pb-24 pt-6 sm:pb-32 sm:pt-10">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="ig-label justify-center">IgniteAI Browser · New</span>
          </Reveal>
          <Reveal delay={60}>
            <img src="/browser/logo.svg" alt="" width={72} height={72} className="mx-auto mt-7 h-[72px] w-[72px]" />
          </Reveal>
          <Reveal delay={100}>
            <h1 className="ig-display mt-6 text-[clamp(36px,6.4vw,66px)]">
              The browser that <span className="ig-accent-italic">thinks</span> with you
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="ig-lead mx-auto mt-5 max-w-2xl text-base sm:text-lg">
              Every new tab is an AI chat with sourced answers. An assistant that can act on any page. Any model, local or
              cloud — and your IgniteAI Studio account, synced. Built on Chromium.
            </p>
          </Reveal>
          <Reveal delay={220} className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <DownloadButton downloads={BROWSER_DOWNLOADS} />
            <Button href="#features" variant="ghost" size="lg" iconTrailing="bi-arrow-down">
              See what it does
            </Button>
          </Reveal>
          <Reveal delay={260}>
            <p className="ig-meta mt-6">
              Free · Windows now, macOS and Linux soon · Built on Chromium {CHROMIUM_VERSION}
            </p>
          </Reveal>
        </div>

        <Reveal direction="scale" delay={200} className="mt-14 sm:mt-20">
          <BrowserShowcase />
        </Reveal>
      </section>

      {/* Features */}
      <section id="features" className="ig-section scroll-mt-24 bg-paper-warm">
        <div className="ig-container">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <span className="ig-label justify-center">Features</span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="ig-display mt-5 text-[clamp(28px,4.6vw,46px)]">Your studio, built into the browser</h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="ig-lead mx-auto mt-4 max-w-xl">
                The same provider-agnostic AI that powers IgniteAI Studio, where you already spend your day.
              </p>
            </Reveal>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BROWSER_FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 70}>
                <article className="ig-glass ig-card-hover h-full rounded-[22px] p-6 transition-transform duration-300">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand text-lg text-white shadow-pop">
                    <i className={`bi ${f.icon}`} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold tracking-tight text-ink">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-mute">{f.body}</p>
                  <ul className="mt-4 space-y-2">
                    {f.points.map((p) => (
                      <li key={p} className="flex gap-2 text-[13px] text-ink-soft">
                        <i className="bi bi-check2 mt-0.5 text-brand" aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* New tab */}
      <section className="ig-section">
        <div className="ig-container grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <div>
            <Reveal>
              <span className="ig-label">New tab</span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="ig-display mt-5 text-[clamp(28px,4.2vw,44px)]">Ask instead of search</h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="ig-lead mt-4 max-w-md">
                Open a tab and ask. IgniteAI searches the web, reads the top results and writes an answer with numbered
                citations you can click through. Follow-ups keep the context. Your history is one click away.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <ul className="mt-7 space-y-3 text-sm text-ink-soft">
                <li className="flex gap-3"><i className="bi bi-globe2 text-brand" aria-hidden="true" /> Live web sources, or turn web off per chat</li>
                <li className="flex gap-3"><i className="bi bi-file-earmark-text text-brand" aria-hidden="true" /> “Documents” mode answers from files in your Studio account</li>
                <li className="flex gap-3"><i className="bi bi-keyboard text-brand" aria-hidden="true" /> Type <kbd className="rounded border border-line px-1.5 font-mono text-xs">ai</kbd> + Space in the address bar to ask from any tab</li>
              </ul>
            </Reveal>
          </div>
          <Reveal direction="right">
            <div className="relative isolate">
              <div className="ig-glass ig-glass-deep rounded-[24px] p-2">
                <img
                  src="/browser/02-newtab-thread-dark.jpg"
                  alt="An answer in IgniteAI Browser with a table, bullet points and inline citations"
                  width={1600}
                  height={1000}
                  loading="lazy"
                  className="block w-full rounded-[18px]"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Sync */}
      <section className="ig-section bg-paper-warm">
        <div className="ig-container grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal direction="left" className="order-2 lg:order-1">
            <div className="ig-glass rounded-[26px] p-6 sm:p-8">
              <div className="flex items-center gap-4">
                <img src="/browser/logo.svg" alt="" width={48} height={48} className="h-12 w-12" />
                <div className="h-px flex-1 bg-line" aria-hidden="true" />
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-[14px] bg-black text-white">
                  <i className="bi bi-hdd-network text-lg" aria-hidden="true" />
                </span>
              </div>
              <div className="mt-2 flex justify-between text-[11px] font-semibold uppercase tracking-widest2 text-ink-faint">
                <span>Browser</span>
                <span>IgniteAI Studio</span>
              </div>
              <ul className="mt-6 divide-y divide-line">
                {SYNC_ITEMS.map((s) => (
                  <li key={s.label} className="flex items-start gap-3.5 py-3.5">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand">
                      <i className={`bi ${s.icon}`} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-ink">{s.label}</span>
                      <span className="block text-[13px] text-ink-mute">{s.detail}</span>
                    </span>
                    <i className="bi bi-arrow-left-right ml-auto mt-2 text-ink-faint" aria-hidden="true" />
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <div className="order-1 lg:order-2">
            <Reveal>
              <span className="ig-label">Account sync</span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="ig-display mt-5 text-[clamp(28px,4.2vw,44px)]">One IgniteAI account. Every device.</h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="ig-lead mt-4 max-w-md">
                Already use IgniteAI Studio? Sign in with the same account — email and password, Google or GitHub — and
                your setup comes with you. Chats answered by your account show up in Studio too.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-5 max-w-md text-sm text-ink-mute">
                Self-hosting Studio? Point the browser at your own deployment in Settings. No account? Everything still
                works with a local model or your own key, and history stays on your device.
              </p>
            </Reveal>
            <Reveal delay={240} className="mt-7">
              <Button href={SITE.demoUrl} variant="ghost" icon="bi-box-arrow-up-right">
                Create a Studio account
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Agent */}
      <section className="ig-section">
        <div className="ig-container">
          <Reveal direction="scale">
            <div className="ig-deep-panel relative isolate overflow-hidden p-6 sm:p-12">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
                <div>
                  <span className="ig-label">Agent</span>
                  <h2 className="mt-5 text-[clamp(28px,4.4vw,46px)] font-extrabold leading-[1.05] tracking-tight text-white">
                    Tell it what to do.
                    <br />
                    <span className="text-white/55">Watch it work. Approve what matters.</span>
                  </h2>
                  <p className="mt-5 max-w-lg text-white/70">
                    The assistant panel reads the page, plans one step at a time and uses real mouse and keyboard input —
                    the same approval-gated ReAct agent design as IgniteAI Studio, aimed at your browser tab.
                  </p>
                  <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {AGENT_STEPS.map((s, i) => (
                      <div key={s.title} className="ig-glass ig-glass-deep rounded-2xl p-4">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand/90 text-[12px] font-bold text-white">{i + 1}</span>
                          <i className={`bi ${s.icon} text-brand-soft`} aria-hidden="true" />
                          <span className="text-sm font-semibold text-white">{s.title}</span>
                        </div>
                        <p className="mt-2 text-[13px] leading-relaxed text-white/60">{s.body}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mx-auto w-full max-w-[360px]">
                  <div className="ig-glass ig-glass-deep rounded-[26px] p-1.5">
                    <img
                      src="/browser/08-panel-agent-approval.jpg"
                      alt="The agent asks for approval before it clicks on a page"
                      width={781}
                      height={1600}
                      loading="lazy"
                      className="block w-full rounded-[21px] object-cover object-top"
                      style={{ aspectRatio: "420 / 640" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Providers */}
      <section className="ig-section-tight">
        <div className="ig-container text-center">
          <Reveal>
            <span className="ig-label justify-center">Any AI</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="ig-display mx-auto mt-5 max-w-2xl text-[clamp(26px,4vw,40px)]">Local, cloud, or your account — your call</h2>
          </Reveal>
        </div>
        <div className="mt-10 space-y-3">
          <Marquee items={BROWSER_PROVIDERS} />
          <Marquee items={[...BROWSER_PROVIDERS].reverse()} reverse slow icon="bi-lightning-charge" />
        </div>
      </section>

      {/* Download */}
      <section id="download" className="ig-section scroll-mt-24 bg-paper-warm">
        <div className="ig-container">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <span className="ig-label justify-center">Download</span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="ig-display mt-5 text-[clamp(28px,4.6vw,46px)]">Get IgniteAI Browser</h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="ig-lead mx-auto mt-4">
                Free. Built on Chromium {CHROMIUM_VERSION}.{" "}
                <a href={RELEASES_URL} rel="noopener" className="underline decoration-line underline-offset-4 hover:text-brand">
                  All releases
                </a>
              </p>
            </Reveal>
          </div>
          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-3">
            {BROWSER_DOWNLOADS.map((d, i) => (
              <Reveal key={d.platform} delay={i * 80}>
                <div className="ig-glass flex h-full flex-col rounded-[24px] p-6">
                  <i className={`bi ${d.icon} text-4xl text-ink`} aria-hidden="true" />
                  <h3 className="mt-4 text-xl font-bold text-ink">{d.label}</h3>
                  <p className="text-sm text-ink-mute">{d.detail}</p>
                  <p className="mt-4 flex-1 text-[13px] leading-relaxed text-ink-mute">{d.requirements}</p>
                  {d.url ? (
                    <>
                      <a href={d.url} rel="noopener" className="btn btn-primary mt-6 justify-center">
                        <i className="bi bi-download" aria-hidden="true" />
                        <span>Download for {d.label}</span>
                      </a>
                      {d.alternate && (
                        <a href={d.alternate.url} rel="noopener" className="btn btn-ghost mt-2 justify-center">
                          <i className="bi bi-file-earmark-zip" aria-hidden="true" />
                          <span>{d.alternate.label}</span>
                        </a>
                      )}
                    </>
                  ) : (
                    <span className="btn btn-ghost mt-6 cursor-default justify-center opacity-60" aria-disabled="true">
                      <i className="bi bi-hourglass-split" aria-hidden="true" />
                      <span>Coming soon</span>
                    </span>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
          {anyDownload && (
            <Reveal delay={120}>
              <p className="mx-auto mt-8 max-w-2xl text-center text-[13px] leading-relaxed text-ink-mute">
                Downloads come from IgniteAI Browser&apos;s GitHub releases. The build isn&apos;t code-signed yet, so
                Windows SmartScreen may say it &ldquo;protected your PC&rdquo; — choose{" "}
                <strong className="text-ink-soft">More info</strong>, then{" "}
                <strong className="text-ink-soft">Run anyway</strong>.
              </p>
            </Reveal>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="ig-section">
        <div className="ig-container grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <Reveal>
              <span className="ig-label">FAQ</span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="ig-display mt-5 text-[clamp(28px,4.2vw,42px)]">Questions, answered</h2>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <FaqAccordion items={BROWSER_FAQ} />
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="ig-container pb-24 sm:pb-32">
        <Reveal direction="scale">
          <div className="ig-deep-panel relative isolate flex flex-col items-center gap-6 overflow-hidden p-8 text-center sm:p-14">
            <img src="/browser/logo.svg" alt="" width={56} height={56} className="h-14 w-14" />
            <h2 className="max-w-xl text-[clamp(26px,4.5vw,42px)] font-extrabold leading-tight text-white">
              Bring IgniteAI to every tab
            </h2>
            <p className="max-w-lg text-white/70">Sign in with your IgniteAI Studio account and pick up right where you left off.</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <DownloadButton downloads={BROWSER_DOWNLOADS} />
              <Button href="/features" variant="ghost-deep" size="lg" icon="bi-grid">
                Explore IgniteAI Studio
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
