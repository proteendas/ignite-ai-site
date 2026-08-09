export type Feature = {
  slug: string;
  icon: string;
  name: string;
  benefit: string;
  description: string;
  tip?: string;
  tag: string;
};

export const FEATURES: Feature[] = [
  {
    slug: "grounded-rag-chat",
    icon: "bi-chat-quote",
    name: "Grounded RAG Chat with Citations",
    benefit: "Answers that quote the exact document line they came from — never a guess.",
    description:
      "Upload PDF, DOCX, TXT, or Markdown and IgniteAI chunks, embeds, and indexes it in a vector store. Every grounded answer arrives with filename#chunk citations and similarity scores in an expandable Sources panel, and chatting against a document is blocked until it finishes ingesting — no silently ungrounded replies.",
    tip: "Retrieval is enforced, not optional: if nothing relevant is found, IgniteAI is instructed to say so instead of inventing an answer.",
    tag: "Core",
  },
  {
    slug: "three-chat-modes",
    icon: "bi-toggle2-on",
    name: "Grounded / General / Agent Modes",
    benefit: "You always know exactly how an answer was produced.",
    description:
      "A visible mode toggle sits above every conversation. Grounded (the default) forces retrieval; General skips it and is clearly labeled as ungrounded model knowledge; Agent hands the model tools it can act with. Every reply carries a badge naming the mode that produced it.",
    tag: "Core",
  },
  {
    slug: "agentic-hitl",
    icon: "bi-shield-check",
    name: "Agentic Tools with Human-in-the-Loop",
    benefit: "The agent can act on your behalf — but nothing external fires without your sign-off.",
    description:
      "Switch to Agent mode and IgniteAI runs a ReAct loop (max 6 steps) against a pluggable tool registry — reading GitHub repos, issues, and PRs, filing issues and comments, and drafting Gmail. Every proposed action pauses the loop and renders an Approve / Edit / Cancel card; write actions like sending an email can never be auto-approved.",
    tip: "Turn on auto-approve for individual read-only tools you trust in Settings — writes always ask, by design.",
    tag: "Agentic",
  },
  {
    slug: "agent-activity-log",
    icon: "bi-clock-history",
    name: "Per-Thread Agent Activity Log",
    benefit: "A full, auditable trail of what the agent proposed and what you decided.",
    description:
      "Every proposed action — approved, edited, or rejected — is timestamped and recorded against its thread. Nothing the agent does happens off the record, so you can always answer 'what did it actually do, and who let it?'",
    tag: "Agentic",
  },
  {
    slug: "local-ai-ollama",
    icon: "bi-hdd-network",
    name: "Local AI with Ollama",
    benefit: "Run the whole studio offline, with zero API keys and zero cloud spend.",
    description:
      "IgniteAI treats Ollama as a first-class provider for both chat and embeddings. A Cloud / Local / Auto connection setting lets Auto mode prefer your local models and transparently fall back to a cloud provider only when it has to, with a live Provider Health panel showing reachability and installed models.",
    tag: "Infrastructure",
  },
  {
    slug: "provider-agnostic-byok",
    icon: "bi-plug",
    name: "12 Providers, Bring Your Own Key",
    benefit: "Never locked to one model vendor — swap providers without touching code.",
    description:
      "Groq, OpenAI, Azure OpenAI, Mistral, Cerebras, OpenRouter, Together, GitHub Models, Google Gemini, Cohere, HuggingFace, and Cloudflare Workers AI all sit behind one adapter interface with automatic failover. Paste your own per-provider key in Settings — it's AES-256-GCM encrypted at rest and takes precedence over any server-configured key.",
    tag: "Infrastructure",
  },
  {
    slug: "intent-routing",
    icon: "bi-signpost-split",
    name: "Intent-Aware Query Routing",
    benefit: "One chat box, four different ways of finding the right answer.",
    description:
      "Every question is classified and routed automatically: to document retrieval, to a guarded natural-language-to-SQL query over structured data, to a compound path that decomposes multi-part questions and synthesizes the sub-answers, or to plain general chat.",
    tip: "Structured-data queries are restricted to read-only SELECTs on an allow-listed table set — no DML, ever.",
    tag: "Core",
  },
  {
    slug: "content-generator",
    icon: "bi-magic",
    name: "Document-Grounded Content Generator",
    benefit: "Turn one source document into a week of on-brand marketing copy.",
    description:
      "Pick an ingested document, a content type (social post, blog draft, ad copy, email, product description), a tone, and a channel, and generate copy that stays strictly grounded in that document's facts. Batch-generate across multiple channels at once, regenerate a variation, edit inline, export to .txt/.md/.docx, and keep everything in a searchable Content Library.",
    tag: "Content",
  },
  {
    slug: "cognitive-assistant",
    icon: "bi-diagram-3",
    name: "Persisted Threads & Conversational Memory",
    benefit: "Conversations that remember context — without blowing up your token bill.",
    description:
      "Named, pinnable, renameable threads persist indefinitely. The live context window keeps the last 8 messages verbatim plus a rolling summary of everything older, so long-running threads stay coherent without resending the full history on every turn. Vague questions get a clarifying follow-up instead of a hallucinated guess, and you can pick from six tones — professional, casual, technical, persuasive, formal, or playful.",
    tag: "Core",
  },
  {
    slug: "dashboard-observability",
    icon: "bi-graph-up-arrow",
    name: "Dashboard & Observability",
    benefit: "See exactly where your tokens, requests, and cost are going.",
    description:
      "A dashboard surfaces tokens used, documents ingested, content pieces generated, and total requests at a glance. The Observability page breaks token usage down per provider with a cost estimate, alongside your own request and error logs — scoped entirely to your account, by design, with no global admin view.",
    tag: "Insights",
  },
  {
    slug: "security-guardrails",
    icon: "bi-lock",
    name: "Security & Guardrails Built In",
    benefit: "Sensible defaults so a self-hosted studio doesn't become a liability.",
    description:
      "Uploads are capped at 20MB and restricted to PDF/DOCX/TXT/MD. Every protected route is gated by middleware. Provider keys and third-party connections are AES-256-GCM encrypted and only ever leave the server as a masked preview or health status. Per-user and per-IP rate limiting protects ingestion, chat, and generation endpoints.",
    tag: "Infrastructure",
  },
  {
    slug: "onboarding-tour",
    icon: "bi-signpost-2",
    name: "Guided First-Run Onboarding",
    benefit: "From empty workspace to your first grounded answer in four steps.",
    description:
      "A short first-login walkthrough carries a new user from uploading their first document, to asking a grounded question, to generating content, to configuring Settings — dismissible any time, and re-triggerable later from Settings if you want a refresher.",
    tag: "Experience",
  },
];

export const FEATURE_TAGS = Array.from(new Set(FEATURES.map((f) => f.tag)));
