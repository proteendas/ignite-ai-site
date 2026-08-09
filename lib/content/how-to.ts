export type HowToStep = {
  title: string;
  detail: string;
};

export type HowToGuide = {
  slug: string;
  icon: string;
  title: string;
  summary: string;
  mockup: "dashboard" | "chat" | "content" | "settings";
  steps: HowToStep[];
};

export const HOW_TO_GUIDES: HowToGuide[] = [
  {
    slug: "create-account",
    icon: "bi-person-check",
    title: "Create your account and sign in",
    summary: "Get from a fresh deployment to a signed-in workspace in under a minute.",
    mockup: "settings",
    steps: [
      { title: "Open your IgniteAI Studio URL", detail: "Whether it's running on localhost, Docker, or your own EC2 instance, the root URL redirects signed-out visitors straight to the login screen." },
      { title: "Sign up with email and password", detail: "Passwords are hashed with bcrypt before they ever touch the database. If your admin configured Google or GitHub OAuth, those buttons appear automatically on the same screen." },
      { title: "Land on your Dashboard", detail: "A first-login onboarding tour offers a four-step walkthrough of uploading a document, asking a grounded question, generating content, and configuring Settings — skip it any time." },
    ],
  },
  {
    slug: "upload-and-ground",
    icon: "bi-file-earmark-arrow-up",
    title: "Upload and ground a document",
    summary: "Turn a PDF, DOCX, TXT, or Markdown file into a citable knowledge source.",
    mockup: "dashboard",
    steps: [
      { title: "Go to Documents and drop a file", detail: "PDF, DOCX, TXT, and Markdown are supported up to 20MB. The file is parsed, chunked into ~700-token pieces with 12% overlap, and embedded." },
      { title: "Watch the status move to Ready", detail: "Documents show processing while they're being chunked and embedded, then flip to ready — or failed with a specific reason if parsing or embedding didn't succeed." },
      { title: "Select it as your grounding source", detail: "A document can't be chatted against until it's ready — this prevents ever getting a silently ungrounded answer while ingestion is still running." },
    ],
  },
  {
    slug: "chat-modes",
    icon: "bi-toggle2-on",
    title: "Chat in Grounded, General, or Agent mode",
    summary: "Pick exactly how much of the model's own knowledge you want in the loop.",
    mockup: "chat",
    steps: [
      { title: "Start in Grounded mode (the default)", detail: "Every answer runs retrieval first and is required to cite the chunks it used — or say plainly that the documents don't cover it." },
      { title: "Switch to General for open-ended questions", detail: "General mode skips retrieval entirely and is clearly labeled on every reply, so an ungrounded answer is never mistaken for a cited one." },
      { title: "Switch to Agent when you need action, not just answers", detail: "Agent mode hands the model your connected tools — see the next guide for how approvals work." },
      { title: "Set a tone from the chat header", detail: "Choose professional, casual, technical, persuasive, formal, or playful — it applies immediately to the next reply." },
    ],
  },
  {
    slug: "approve-agent-actions",
    icon: "bi-shield-check",
    title: "Approve or edit an agent action",
    summary: "Stay in control of anything the agent does outside the chat window.",
    mockup: "chat",
    steps: [
      { title: "Ask for something that requires a tool", detail: "For example, \"open a GitHub issue summarizing this bug\" or \"draft a follow-up email to the team.\"" },
      { title: "Review the proposed action card", detail: "The exact payload — the issue title and body, or the email's to/subject/body — renders before anything executes." },
      { title: "Approve, edit, or cancel", detail: "Edit in place if the draft needs a tweak, approve to execute immediately, or cancel to have the agent adapt and try another approach." },
      { title: "Check the Agent Activity Log", detail: "Every decision is timestamped and kept per-thread, so you always have an audit trail of what the agent proposed and what you decided." },
    ],
  },
  {
    slug: "generate-content",
    icon: "bi-magic",
    title: "Generate content from a document",
    summary: "Repurpose one source document into ready-to-publish marketing copy.",
    mockup: "content",
    steps: [
      { title: "Open Content Generator and pick a document", detail: "Only ready (fully ingested) documents are selectable as a grounding source." },
      { title: "Choose content type, tone, and channel", detail: "Content types include social posts, blog drafts, ad copy, email, and product descriptions, each generated in the tone and channel you pick — or select multiple channels for a batch run." },
      { title: "Generate, then edit or regenerate", detail: "Edit any output inline, or regenerate a fresh variation if the first pass doesn't land." },
      { title: "Export or save to your library", detail: "Export to .txt, .md, or .docx, or save to the Content Library to reuse and reference later." },
    ],
  },
  {
    slug: "connect-api-keys",
    icon: "bi-key",
    title: "Connect your own API keys (BYO-key)",
    summary: "Use your own provider quota instead of the server's shared key.",
    mockup: "settings",
    steps: [
      { title: "Open Settings → API Keys", detail: "You'll see the list of supported providers with a masked preview of any key already configured server-side." },
      { title: "Paste your key for any provider", detail: "Your key is AES-256-GCM encrypted at rest and decrypted only server-side at call time — it's never returned to the client in plaintext." },
      { title: "Your key takes precedence automatically", detail: "Once saved, your personal key is used ahead of any environment-level key for that provider, with no further configuration needed." },
    ],
  },
  {
    slug: "run-offline-ollama",
    icon: "bi-hdd-network",
    title: "Run fully offline with Ollama",
    summary: "Zero API keys, zero cloud spend, zero data leaving your machine.",
    mockup: "settings",
    steps: [
      { title: "Install Ollama and pull a model", detail: "Point IgniteAI at your local Ollama server — no cloud provider key required for chat or embeddings." },
      { title: "Set Connection Type to Local or Auto", detail: "Local forces every request through Ollama; Auto prefers Ollama and falls back to a configured cloud provider only if it's unreachable." },
      { title: "Check Provider Health in Settings", detail: "The Provider Health panel shows whether Ollama is reachable and lists the models you have installed." },
    ],
  },
  {
    slug: "review-usage",
    icon: "bi-graph-up-arrow",
    title: "Review usage and cost in Observability",
    summary: "Know exactly what each provider is costing you before a bill ever arrives.",
    mockup: "dashboard",
    steps: [
      { title: "Open Observability from the sidebar", detail: "See token usage broken down per provider, with a cost estimate calculated against a static per-provider rate table." },
      { title: "Check recent requests and errors", detail: "Per-user request and error logs help you catch a misconfigured provider or a failing ingestion before it becomes a pattern." },
      { title: "Everything here is scoped to your account", detail: "There's no global admin view by design — Observability shows exactly what you generated, nothing more." },
    ],
  },
];
