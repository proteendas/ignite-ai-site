import MockupFrame from "./MockupFrame";

const PROVIDERS = [
  { name: "Groq", status: "Online", ok: true },
  { name: "Google Gemini", status: "Online", ok: true },
  { name: "Ollama (local)", status: "Not detected", ok: false },
];

const KEYS = [
  { name: "Groq", state: "•••• configured" },
  { name: "Google Gemini", state: "•••• configured" },
  { name: "OpenAI", state: "Not set" },
];

const AUTO_APPROVE = [
  { tool: "github_list_issues", on: true, locked: false },
  { tool: "github_get_file", on: true, locked: false },
  { tool: "email_send", on: false, locked: true },
];

export default function SettingsMockup() {
  return (
    <MockupFrame title="igniteai.studio/settings">
      <div className="grid grid-cols-1 gap-3 p-4 text-[11px] sm:p-5 sm:text-xs md:grid-cols-2">
        <div className="rounded-lg border border-line-soft bg-bone p-4">
          <p className="ig-meta mb-3">Provider health</p>
          <ul className="space-y-2.5">
            {PROVIDERS.map((provider) => (
              <li key={provider.name} className="flex items-center justify-between text-ink-soft">
                <span className="flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 rounded-full ${provider.ok ? "bg-emerald-500" : "bg-ink-faint"}`} aria-hidden="true" />
                  {provider.name}
                </span>
                <span className={provider.ok ? "text-emerald-500" : "text-ink-faint"}>{provider.status}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-line-soft bg-bone p-4">
          <p className="ig-meta mb-3">API keys (BYO-key)</p>
          <ul className="space-y-2.5">
            {KEYS.map((key) => (
              <li key={key.name} className="flex items-center justify-between text-ink-soft">
                <span>{key.name}</span>
                <span className="ig-pill py-0.5 text-[10px]">{key.state}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-line-soft bg-bone p-4">
          <p className="ig-meta mb-3">Connections</p>
          <ul className="space-y-2.5">
            <li className="flex items-center justify-between text-ink-soft">
              <span className="flex items-center gap-2">
                <i className="bi bi-github" aria-hidden="true" /> GitHub
              </span>
              <span className="flex items-center gap-1 text-emerald-500">
                <i className="bi bi-check-circle-fill" aria-hidden="true" /> Connected
              </span>
            </li>
            <li className="flex items-center justify-between text-ink-soft">
              <span className="flex items-center gap-2">
                <i className="bi bi-envelope" aria-hidden="true" /> Gmail
              </span>
              <span className="btn btn-ghost btn-sm !py-1 !px-2.5">Connect</span>
            </li>
          </ul>
        </div>

        <div className="rounded-lg border border-line-soft bg-bone p-4">
          <p className="ig-meta mb-3">Auto-approve (read-only only)</p>
          <ul className="space-y-2.5">
            {AUTO_APPROVE.map((rule) => (
              <li key={rule.tool} className="flex items-center justify-between text-ink-soft">
                <span className="truncate font-mono">{rule.tool}</span>
                {rule.locked ? (
                  <span className="ig-pill py-0.5 text-[10px]">Always asks</span>
                ) : (
                  <span
                    className={`inline-flex h-4 w-8 items-center rounded-full p-0.5 ${rule.on ? "bg-brand justify-end" : "bg-line justify-start"}`}
                  >
                    <span className="h-3 w-3 rounded-full bg-white" />
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </MockupFrame>
  );
}
