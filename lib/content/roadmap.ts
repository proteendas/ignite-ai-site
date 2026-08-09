export type RoadmapItem = {
  title: string;
  detail: string;
};

export type RoadmapGroup = {
  status: "In Progress" | "Planned" | "Exploring";
  icon: string;
  blurb: string;
  items: RoadmapItem[];
};

export const ROADMAP: RoadmapGroup[] = [
  {
    status: "In Progress",
    icon: "bi-gear-wide-connected",
    blurb: "Hardening what's already shipped before it's declared stable.",
    items: [
      {
        title: "Live end-to-end provider verification",
        detail: "A full runtime pass confirming grounded chat, streaming, and embeddings behave correctly against every one of the 12 supported chat providers under real API keys, not just their documented contracts.",
      },
      {
        title: "Continued mobile responsiveness pass",
        detail: "Building on the recent chat and sidebar rework, extending the same off-canvas, touch-friendly treatment to Documents, Content Generator, and Observability.",
      },
    ],
  },
  {
    status: "Planned",
    icon: "bi-signpost-2",
    blurb: "Committed next steps, following the same tool-registry and adapter patterns already in place.",
    items: [
      {
        title: "Web search as an agent tool",
        detail: "A read-only search tool for Agent mode, following the same one-file, one-registry-entry pattern already used for GitHub and Gmail.",
      },
      {
        title: "Calendar and Slack/Jira tools",
        detail: "Extending the tool registry to scheduling and team-communication actions, all gated behind the same approve/edit/cancel HITL flow.",
      },
      {
        title: "Microsoft Graph email support",
        detail: "An Outlook/Graph-backed alternative to the current Gmail-only send tool, deferred from the initial agentic release to ship as its own well-tested path.",
      },
    ],
  },
  {
    status: "Exploring",
    icon: "bi-compass",
    blurb: "Directions under active design — not yet committed to a specific release.",
    items: [
      {
        title: "FAISS as a local vector store option",
        detail: "An interface stub already exists in the codebase; turning it into a fully local, dependency-light alternative to Chroma for single-machine deployments.",
      },
      {
        title: "Azure AI Search as a managed vector store option",
        detail: "For teams already standardized on Azure, wiring the existing stub interface up to a real Azure AI Search index.",
      },
      {
        title: "Optional shared workspace mode",
        detail: "IgniteAI Studio is deliberately single-account today, with no admin role or global view. A shared, permissioned workspace for small teams is being explored without compromising that per-user privacy default.",
      },
    ],
  },
];
