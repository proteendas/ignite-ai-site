import MockupFrame from "./MockupFrame";

const OUTPUTS = [
  {
    channel: "LinkedIn",
    icon: "bi-linkedin",
    body: "Most SaaS contracts hide auto-renewal in a single clause. Here's how we surface that risk automatically — grounded in the actual PDF, not a guess.",
  },
  {
    channel: "Email",
    icon: "bi-envelope",
    body: "Subject: Your Q3 vendor terms, summarized. Hi team — IgniteAI flagged one clause worth a second look before renewal…",
  },
  {
    channel: "Blog draft",
    icon: "bi-file-earmark-richtext",
    body: "## Reading the fine print, automatically\nEvery vendor contract has a clause nobody re-reads until it's too late…",
  },
];

const LIBRARY = [
  { title: "Q3 renewal risk — LinkedIn post", type: "Social", date: "Aug 6" },
  { title: "Onboarding guide — email sequence", type: "Email", date: "Aug 3" },
  { title: "Release notes — blog draft", type: "Blog", date: "Jul 28" },
];

export default function ContentGeneratorMockup() {
  return (
    <MockupFrame title="igniteai.studio/content-generator">
      <div className="p-4 text-[11px] sm:p-5 sm:text-xs">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="ig-pill">
            <i className="bi bi-file-earmark-text" aria-hidden="true" /> vendor-contract-q3.pdf
          </span>
          <span className="ig-pill">
            <i className="bi bi-chat-square-text" aria-hidden="true" /> Social post
          </span>
          <span className="ig-pill">
            <i className="bi bi-emoji-smile" aria-hidden="true" /> Persuasive
          </span>
          <button type="button" className="btn btn-primary btn-sm ml-auto !py-1.5 !px-3">
            <i className="bi bi-magic" aria-hidden="true" /> Generate
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {OUTPUTS.map((output) => (
            <div key={output.channel} className="flex flex-col rounded-lg border border-line-soft bg-bone p-3">
              <p className="mb-2 flex items-center gap-1.5 font-semibold text-ink">
                <i className={`bi ${output.icon} text-brand`} aria-hidden="true" /> {output.channel}
              </p>
              <p className="flex-1 leading-relaxed text-ink-mute">{output.body}</p>
              <div className="mt-3 flex items-center gap-3 border-t border-line-soft pt-2 text-ink-faint">
                <i className="bi bi-pencil" aria-hidden="true" />
                <i className="bi bi-arrow-repeat" aria-hidden="true" />
                <i className="bi bi-download" aria-hidden="true" />
                <i className="bi bi-bookmark ml-auto text-brand" aria-hidden="true" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-lg border border-line-soft bg-bone p-4">
          <p className="ig-meta mb-3">Saved content</p>
          <ul className="divide-y divide-line-soft">
            {LIBRARY.map((item) => (
              <li key={item.title} className="flex items-center justify-between gap-3 py-2 text-ink-soft">
                <span className="truncate">{item.title}</span>
                <span className="ig-pill shrink-0 py-0.5 text-[10px]">{item.type}</span>
                <span className="shrink-0 text-ink-faint">{item.date}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </MockupFrame>
  );
}
