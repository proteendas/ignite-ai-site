import MockupFrame from "./MockupFrame";

export default function ChatMockup({ variant = "grounded" }: { variant?: "grounded" | "agent" }) {
  return (
    <MockupFrame title="igniteai.studio/chat">
      <div className="flex flex-col text-[11px] sm:text-xs">
        <div className="flex flex-wrap items-center gap-2 border-b border-line-soft bg-paper-warm px-4 py-3">
          <div className="flex overflow-hidden rounded-full border border-line">
            {["Grounded", "General", "Agent"].map((mode) => {
              const isActive = variant === "agent" ? mode === "Agent" : mode === "Grounded";
              return (
                <span
                  key={mode}
                  className={`px-2.5 py-1 ${isActive ? "bg-brand text-white" : "text-ink-faint"}`}
                >
                  {mode}
                </span>
              );
            })}
          </div>
          <span className="ig-pill ml-auto py-1">
            <i className="bi bi-chat-left-text" aria-hidden="true" /> Technical tone
          </span>
          <span className="ig-pill py-1">
            <i className="bi bi-cpu" aria-hidden="true" /> 1,204 tokens
          </span>
        </div>

        <div className="space-y-3 p-4 sm:p-5">
          <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-brand/90 px-4 py-2.5 text-white sm:max-w-[70%]">
            Summarize the SLA terms in the Q3 vendor contract and flag any auto-renewal clauses.
          </div>

          {variant === "grounded" ? (
            <div className="max-w-[92%] rounded-2xl rounded-tl-sm border border-line-soft bg-bone px-4 py-3 text-ink-soft sm:max-w-[80%]">
              <p className="mb-2">
                The contract guarantees 99.9% uptime with credits for breaches, and auto-renews for 12 months unless
                either party gives 60 days&apos; written notice.
              </p>
              <div className="flex flex-wrap gap-1.5">
                <span className="ig-pill py-0.5 text-[10px]">vendor-contract.pdf#12</span>
                <span className="ig-pill py-0.5 text-[10px]">vendor-contract.pdf#14</span>
              </div>
              <p className="mt-2 flex items-center gap-1.5 text-brand">
                <i className="bi bi-patch-check-fill" aria-hidden="true" /> Grounded &middot; Sources (2)
              </p>
            </div>
          ) : (
            <div className="max-w-[94%] rounded-2xl rounded-tl-sm border border-brand/40 bg-brand-tint px-4 py-3 text-ink-soft sm:max-w-[82%]">
              <p className="mb-3 flex items-center gap-1.5 font-semibold text-brand">
                <i className="bi bi-robot" aria-hidden="true" /> Proposed action &middot; github_create_issue
              </p>
              <div className="mb-3 rounded-lg border border-line-soft bg-paper p-3">
                <p className="ig-meta mb-1">repo: acme/vendor-ops</p>
                <p className="mb-1 font-semibold text-ink">Flag auto-renewal clause before Sept 30</p>
                <p className="text-ink-faint">
                  Vendor contract auto-renews 12mo unless cancelled 60 days out. Opening for visibility ahead of the
                  deadline.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="btn btn-primary btn-sm !py-1.5 !px-3">Approve</span>
                <span className="btn btn-ghost btn-sm !py-1.5 !px-3">Edit</span>
                <span className="btn btn-ghost btn-sm !py-1.5 !px-3">Cancel</span>
              </div>
            </div>
          )}
        </div>

        <div className="mt-auto flex items-center gap-2 border-t border-line-soft bg-paper-warm p-3">
          <i className="bi bi-paperclip text-ink-faint" aria-hidden="true" />
          <span className="flex-1 text-ink-faint">Ask IgniteAI anything about your documents&hellip;</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-white">
            <i className="bi bi-arrow-up" aria-hidden="true" />
          </span>
        </div>
      </div>
    </MockupFrame>
  );
}
