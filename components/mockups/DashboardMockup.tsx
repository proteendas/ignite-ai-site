import MockupFrame from "./MockupFrame";

const NAV_ICONS = [
  { icon: "bi-grid-1x2-fill", active: true, label: "Dashboard" },
  { icon: "bi-chat-dots", label: "Chat" },
  { icon: "bi-folder2-open", label: "Documents" },
  { icon: "bi-magic", label: "Content Generator" },
  { icon: "bi-graph-up-arrow", label: "Observability" },
  { icon: "bi-gear", label: "Settings" },
];

const STATS = [
  { icon: "bi-cpu", value: "128.4K", label: "Tokens used" },
  { icon: "bi-file-earmark-text", value: "24", label: "Documents" },
  { icon: "bi-magic", value: "57", label: "Content pieces" },
  { icon: "bi-arrow-left-right", value: "412", label: "Requests" },
];

const ACTIVITY = [
  { icon: "bi-file-earmark-check", text: "vendor-contract-q3.pdf finished ingesting", time: "2m ago" },
  { icon: "bi-chat-quote", text: "Grounded answer cited 3 chunks in “Onboarding”", time: "18m ago" },
  { icon: "bi-shield-check", text: "Approved agent action: github_create_issue", time: "41m ago" },
  { icon: "bi-magic", text: "Generated 3 LinkedIn variations from release-notes.md", time: "1h ago" },
];

export default function DashboardMockup() {
  return (
    <MockupFrame title="igniteai.studio/dashboard">
      <div className="flex text-[11px] sm:text-xs">
        <div className="flex w-12 shrink-0 flex-col items-center gap-3 border-r border-line-soft bg-paper-warm py-4 sm:w-14">
          <span className="mb-2 flex h-7 w-7 items-center justify-center rounded-md bg-black">
            <i className="bi bi-fire text-[13px] text-brand" aria-hidden="true" />
          </span>
          {NAV_ICONS.map((item) => (
            <span
              key={item.label}
              title={item.label}
              className={`flex h-8 w-8 items-center justify-center rounded-lg ${item.active ? "bg-brand text-white" : "text-ink-faint"}`}
            >
              <i className={`bi ${item.icon}`} aria-hidden="true" />
            </span>
          ))}
        </div>

        <div className="min-w-0 flex-1 p-4 sm:p-6">
          <div className="mb-5">
            <p className="font-serif text-lg text-ink sm:text-xl">Dashboard</p>
            <p className="text-ink-faint">Everything your studio has ingested, answered, and shipped.</p>
          </div>

          <div className="mb-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
            {STATS.map((stat) => (
              <div key={stat.label} className="rounded-lg border border-line-soft bg-bone p-3">
                <i className={`bi ${stat.icon} mb-2 block text-brand`} aria-hidden="true" />
                <p className="text-sm font-bold text-ink sm:text-base">{stat.value}</p>
                <p className="text-ink-faint">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="rounded-lg border border-line-soft bg-bone p-4">
              <p className="ig-meta mb-3">Quick actions</p>
              <div className="space-y-2">
                {["Upload a document", "Start a grounded chat", "Generate content"].map((label) => (
                  <div key={label} className="flex items-center justify-between rounded-md border border-line-soft px-3 py-2 text-ink-soft">
                    {label}
                    <i className="bi bi-arrow-right text-brand" aria-hidden="true" />
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-line-soft bg-bone p-4">
              <p className="ig-meta mb-3">Recent activity</p>
              <ul className="space-y-2.5">
                {ACTIVITY.map((item) => (
                  <li key={item.text} className="flex items-start gap-2.5 text-ink-soft">
                    <i className={`bi ${item.icon} mt-0.5 text-brand`} aria-hidden="true" />
                    <span className="flex-1">{item.text}</span>
                    <span className="shrink-0 text-ink-faint">{item.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </MockupFrame>
  );
}
