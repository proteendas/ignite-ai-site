export const SITE = {
  name: "IgniteAI Studio",
  shortName: "Ignite",
  tagline: "Spark intelligence from any document.",
  description:
    "IgniteAI Studio is a self-hosted, provider-agnostic AI studio — grounded RAG chat with citations, an approval-gated agent that can act, and a content generator, all running on your own documents and your own infrastructure.",
  demoUrl: "https://ignite-ai-studio.vercel.app/",
  githubUrl: "https://github.com/proteendas/ignite-ai-studio",
  contactEmail: "prot.das15@gmail.com",
  creator: {
    name: "Proteen Das",
    role: "Creator & Maintainer",
    bio: "I built IgniteAI Studio spec-first — every feature starts as a written spec before a line of code ships. My goal: a studio-grade RAG and agent platform that a single developer can self-host, extend, and fully own, without renting a black-box SaaS.",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Features", href: "/features" },
    { label: "Browser", href: "/browser" },
    { label: "How to Use", href: "/how-to-use" },
    { label: "Docs", href: "/docs" },
    { label: "What's New", href: "/whats-new" },
    { label: "Roadmap", href: "/roadmap" },
    { label: "Pricing", href: "/pricing" },
    { label: "Contact", href: "/contact" },
  ],
  stats: [
    { value: "12", label: "LLM providers", suffix: "+" },
    { value: "6", label: "ReAct steps", suffix: " max" },
    { value: "100", label: "self-hosted", suffix: "%" },
    { value: "0", label: "monthly cost", suffix: "$" },
  ],
} as const;

export type NavLink = (typeof SITE.nav)[number];
