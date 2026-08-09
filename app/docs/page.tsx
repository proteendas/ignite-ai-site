import type { Metadata } from "next";
import Reveal from "@/components/layout/Reveal";
import Button from "@/components/ui/Button";
import DemoButton from "@/components/ui/DemoButton";
import CodeBlock from "@/components/ui/CodeBlock";
import { PROVIDER_ENV, CORE_ENV } from "@/lib/content/docs";
import { SITE } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Docs",
  description: "Set up IgniteAI Studio locally with Docker, or deploy it to your own cloud host behind Caddy — the same path the live demo runs on.",
};

const TOC = [
  { id: "quick-start", label: "Quick start (Docker)" },
  { id: "dev-mode", label: "Development mode" },
  { id: "cloud-deploy", label: "Cloud deployment (EC2 + Caddy)" },
  { id: "manual-setup", label: "Manual setup (no Docker)" },
  { id: "providers", label: "Choosing a provider" },
  { id: "env-vars", label: "Environment variables" },
  { id: "data", label: "Data & persistence" },
];

export default function DocsPage() {
  return (
    <>
      <section className="ig-container pb-10 pt-6 sm:pb-14 sm:pt-10">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="ig-label justify-center">Docs</span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="ig-display mt-6 text-[clamp(34px,6vw,58px)]">Run it locally, or put it on your own host</h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="ig-lead mx-auto mt-5 max-w-2xl text-base sm:text-lg">
              Everything below is the same path the live demo runs on: Docker Compose locally, and a Caddy-fronted
              production overlay on a single cloud instance.
            </p>
          </Reveal>
          <Reveal delay={200} className="mt-8">
            <DemoButton size="lg" />
          </Reveal>
        </div>
      </section>

      <section className="ig-section pt-0">
        <div className="ig-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
            <Reveal direction="left" className="lg:sticky lg:top-28 lg:self-start">
              <p className="ig-meta mb-3">On this page</p>
              <ul className="space-y-1 border-l border-line-soft pl-4">
                {TOC.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="block py-1.5 text-sm text-ink-mute transition-colors hover:text-brand">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>

            <div className="min-w-0 space-y-16">
              <Reveal id="quick-start" className="scroll-mt-28">
                <span className="ig-label">Recommended</span>
                <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Quick start with Docker</h2>
                <p className="ig-lead mt-3 max-w-2xl">No local Node.js or Chroma install required — this is the primary, supported path.</p>
                <div className="mt-6 space-y-4">
                  <p className="text-sm text-ink-mute">
                    <strong className="text-ink">1.</strong> Copy the environment template and add at least one chat
                    provider key and one embeddings key:
                  </p>
                  <CodeBlock label="terminal">{`cp .env.example .env`}</CodeBlock>
                  <p className="text-sm text-ink-mute">
                    Generate a session secret and an encryption key for stored API keys:
                  </p>
                  <CodeBlock label="terminal">{`openssl rand -base64 32   # NEXTAUTH_SECRET\nopenssl rand -base64 32   # ENCRYPTION_KEY`}</CodeBlock>
                  <p className="text-sm text-ink-mute">
                    <strong className="text-ink">2.</strong> Build and start everything:
                  </p>
                  <CodeBlock label="terminal">{`docker compose up --build`}</CodeBlock>
                  <p className="text-sm leading-relaxed text-ink-mute">
                    This starts two containers: <code className="rounded bg-bone px-1.5 py-0.5 font-mono text-[0.85em]">app</code> (Next.js, on{" "}
                    <code className="rounded bg-bone px-1.5 py-0.5 font-mono text-[0.85em]">localhost:3000</code>) and{" "}
                    <code className="rounded bg-bone px-1.5 py-0.5 font-mono text-[0.85em]">chroma</code> (the vector database, on port 8000).
                    SQLite data and the Chroma index both persist in named Docker volumes across restarts.
                  </p>
                  <p className="text-sm text-ink-mute">
                    <strong className="text-ink">3.</strong> Open <code className="rounded bg-bone px-1.5 py-0.5 font-mono text-[0.85em]">localhost:3000</code>, register an
                    account, upload a document on the Documents page, then try Chat and Content Generator.
                  </p>
                  <p className="rounded-lg border border-line-soft bg-paper-warm p-3 text-xs leading-relaxed text-ink-mute">
                    <i className="bi bi-lightbulb mr-1.5 text-brand" aria-hidden="true" />
                    Port already in use? Both host ports are overridable without editing the compose file:{" "}
                    <code className="rounded bg-bone px-1.5 py-0.5 font-mono text-[0.85em]">APP_PORT=3010 CHROMA_PORT=8010 docker compose up --build</code>.
                    To stop: <code className="rounded bg-bone px-1.5 py-0.5 font-mono text-[0.85em]">docker compose down</code> (add{" "}
                    <code className="rounded bg-bone px-1.5 py-0.5 font-mono text-[0.85em]">-v</code> to also wipe persisted volumes).
                  </p>
                </div>
              </Reveal>

              <Reveal id="dev-mode" className="scroll-mt-28">
                <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Development mode (hot reload)</h2>
                <p className="ig-lead mt-3 max-w-2xl">Still via Docker — your source tree mounts into the container and edits reload live.</p>
                <div className="mt-6">
                  <CodeBlock label="terminal">{`docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build`}</CodeBlock>
                </div>
              </Reveal>

              <Reveal id="cloud-deploy" className="scroll-mt-28">
                <span className="ig-label">Same setup as the live demo</span>
                <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Production / cloud deployment</h2>
                <p className="ig-lead mt-3 max-w-2xl">
                  A production override keeps <code className="rounded bg-bone px-1.5 py-0.5 font-mono text-[0.85em]">app</code> and{" "}
                  <code className="rounded bg-bone px-1.5 py-0.5 font-mono text-[0.85em]">chroma</code> internal-only and puts{" "}
                  <strong className="text-ink">Caddy</strong> in front as the sole public entrypoint on ports 80/443 — this
                  is exactly how the live demo above is deployed, on a single EC2 instance.
                </p>
                <div className="mt-6 space-y-4">
                  <p className="text-sm text-ink-mute">On your cloud instance, provide a production env file and a Caddyfile for your domain, then run:</p>
                  <CodeBlock label="terminal">{`docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d --build`}</CodeBlock>
                  <p className="text-sm leading-relaxed text-ink-mute">
                    Caddy handles TLS automatically once it can reach a domain pointed at your instance; for an IP-only
                    deployment (like the live demo), it serves plain HTTP on port 80. Secrets for this mode live in{" "}
                    <code className="rounded bg-bone px-1.5 py-0.5 font-mono text-[0.85em]">.env.production</code> rather than{" "}
                    <code className="rounded bg-bone px-1.5 py-0.5 font-mono text-[0.85em]">.env</code>, so a dev key never
                    accidentally ships to production.
                  </p>
                </div>
              </Reveal>

              <Reveal id="manual-setup" className="scroll-mt-28">
                <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Manual setup (without Docker)</h2>
                <p className="ig-lead mt-3 max-w-2xl">If you&apos;d rather run Node directly, Chroma just needs to run somewhere reachable.</p>
                <div className="mt-6 space-y-4">
                  <CodeBlock label="terminal">{`npm install\ncp .env.example .env.local\n# Edit .env.local: set an AI provider key, and either run your own\n# Chroma server or point CHROMA_URL at one.\nnpm run dev`}</CodeBlock>
                  <p className="text-sm leading-relaxed text-ink-mute">Run Chroma on its own, either via Docker:</p>
                  <CodeBlock label="terminal">{`docker run -p 8000:8000 chromadb/chroma`}</CodeBlock>
                  <p className="text-sm leading-relaxed text-ink-mute">
                    or with Python:{" "}
                    <code className="rounded bg-bone px-1.5 py-0.5 font-mono text-[0.85em]">pip install chromadb && chroma run --path ./chroma-data</code>. Either
                    way, set <code className="rounded bg-bone px-1.5 py-0.5 font-mono text-[0.85em]">CHROMA_URL=http://localhost:8000</code> in{" "}
                    <code className="rounded bg-bone px-1.5 py-0.5 font-mono text-[0.85em]">.env.local</code>.
                  </p>
                </div>
              </Reveal>

              <Reveal id="providers" className="scroll-mt-28">
                <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Choosing a provider</h2>
                <p className="ig-lead mt-3 max-w-2xl">
                  Only one provider needs a key to get started. Set <code className="rounded bg-bone px-1.5 py-0.5 font-mono text-[0.85em]">AI_PROVIDER</code>, or leave it
                  unset and the app auto-selects the first configured provider from a fixed priority order.
                </p>
                <div className="mt-6 overflow-x-auto rounded-xl border border-line-soft">
                  <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-line-soft bg-paper-warm">
                        <th className="px-4 py-3 font-semibold text-ink">Provider</th>
                        <th className="px-4 py-3 font-semibold text-ink">Env var(s)</th>
                        <th className="px-4 py-3 font-semibold text-ink">Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {PROVIDER_ENV.map((row) => (
                        <tr key={row.provider} className="border-b border-line-soft last:border-0">
                          <td className="px-4 py-3 font-medium text-ink">{row.provider}</td>
                          <td className="px-4 py-3 font-mono text-xs text-brand">{row.envVar}</td>
                          <td className="px-4 py-3 text-ink-mute">{row.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Reveal>

              <Reveal id="env-vars" className="scroll-mt-28">
                <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Environment variables reference</h2>
                <p className="ig-lead mt-3 max-w-2xl">Beyond provider keys, these control auth, storage, and encryption.</p>
                <div className="mt-6 overflow-x-auto rounded-xl border border-line-soft">
                  <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-line-soft bg-paper-warm">
                        <th className="px-4 py-3 font-semibold text-ink">Variable</th>
                        <th className="px-4 py-3 font-semibold text-ink">Required</th>
                        <th className="px-4 py-3 font-semibold text-ink">Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {CORE_ENV.map((row) => (
                        <tr key={row.name} className="border-b border-line-soft last:border-0">
                          <td className="px-4 py-3 font-mono text-xs text-brand">{row.name}</td>
                          <td className="px-4 py-3">
                            {row.required ? (
                              <span className="ig-pill py-0.5 text-[10px] !text-brand">Required</span>
                            ) : (
                              <span className="ig-pill py-0.5 text-[10px]">Optional</span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-ink-mute">{row.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Reveal>

              <Reveal id="data" className="scroll-mt-28">
                <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Data &amp; persistence</h2>
                <p className="ig-lead mt-3 max-w-2xl">Everything your studio holds lives in volumes you own, not a vendor&apos;s database.</p>
                <ul className="mt-6 space-y-3">
                  <li className="flex gap-3 text-sm text-ink-mute">
                    <i className="bi bi-hdd-stack mt-0.5 text-brand" aria-hidden="true" />
                    <span>
                      <strong className="text-ink">sqlite-data</strong> — users, documents, chat threads, generated
                      content, usage logs, and encrypted keys/connections.
                    </span>
                  </li>
                  <li className="flex gap-3 text-sm text-ink-mute">
                    <i className="bi bi-diagram-3 mt-0.5 text-brand" aria-hidden="true" />
                    <span>
                      <strong className="text-ink">chroma-data</strong> — the embedded vector index for every ingested
                      document.
                    </span>
                  </li>
                  <li className="flex gap-3 text-sm text-ink-mute">
                    <i className="bi bi-exclamation-triangle mt-0.5 text-brand" aria-hidden="true" />
                    <span>
                      Both are named Docker volumes, so they survive <code className="rounded bg-bone px-1.5 py-0.5 font-mono text-[0.85em]">docker compose down</code> —
                      only <code className="rounded bg-bone px-1.5 py-0.5 font-mono text-[0.85em]">docker compose down -v</code> removes them.
                    </span>
                  </li>
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="ig-container pb-24 sm:pb-32">
        <Reveal direction="scale">
          <div className="ig-deep-panel flex flex-col items-center gap-6 p-8 text-center sm:p-14">
            <h2 className="max-w-xl text-[clamp(26px,4.5vw,42px)] font-extrabold leading-tight text-white">
              This exact setup is already running
            </h2>
            <p className="max-w-lg text-white/70">The live demo is a real deployment of the production path documented above.</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <DemoButton size="lg" />
              <Button href={SITE.githubUrl} variant="ghost-deep" size="lg" icon="bi-github">
                Read the full README
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
