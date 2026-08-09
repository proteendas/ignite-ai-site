export type ChangelogEntry = {
  version: string;
  date: string;
  title: string;
  tags: string[];
  items: string[];
};

export const CHANGELOG: ChangelogEntry[] = [
  {
    version: "v1.3.0",
    date: "2026-08-09",
    title: "Production Docker & mobile polish",
    tags: ["Infrastructure", "UI"],
    items: [
      "Added a production Docker Compose overlay with a Caddy reverse proxy in front of the app and Chroma, ready for an EC2-style single-instance deployment with automatic HTTPS.",
      "Reworked the chat window and thread sidebar for mobile: the thread list now collapses into an off-canvas drawer and the composer bar adapts to small viewports.",
      "General layout and responsiveness bug fixes across the authenticated shell (sidebar, navbar, and chat).",
    ],
  },
  {
    version: "v1.2.0",
    date: "2026-07-20",
    title: "Agentic tools, human-in-the-loop, and sign-in polish",
    tags: ["Agentic", "Auth"],
    items: [
      "Shipped Agent mode: a ReAct loop (max 6 steps) against a pluggable tool registry, starting with GitHub (read repos/issues/PRs, create issues and comments) and Gmail (draft + send).",
      "Every proposed agent action now renders an Approve / Edit / Cancel card before it executes — write actions can never be auto-approved.",
      "Added a per-thread Agent Activity Log recording every proposed action and the decision made on it, with timestamps.",
      "Introduced per-tool auto-approve settings, scoped to read-only tools and off by default.",
      "Enhanced the login screen with provider icons and a cleaner sign-in / sign-up layout.",
    ],
  },
  {
    version: "v1.0.0",
    date: "2026-07-19",
    title: "IgniteAI Studio foundation",
    tags: ["Core"],
    items: [
      "Initial spec-first build on Next.js 14 (App Router), TypeScript, and Tailwind CSS.",
      "Grounded RAG chat: document upload and parsing (PDF/DOCX/TXT/MD), chunking, embedding, and Chroma-backed retrieval with citations and similarity scores.",
      "Explicit Grounded / General / Agent mode toggle with a badge on every answer.",
      "Intent-aware routing across document retrieval, guarded natural-language-to-SQL, compound queries, and general chat.",
      "Provider-agnostic chat layer across 12 LLM providers with automatic failover, plus a dedicated embeddings adapter defaulting to Google Gemini.",
      "Content Generator for turning ingested documents into social posts, blog drafts, ad copy, email, and product descriptions.",
      "Dashboard, per-user Observability, Settings (API keys, preferences, connections, danger zone), and a first-login onboarding tour.",
    ],
  },
];
