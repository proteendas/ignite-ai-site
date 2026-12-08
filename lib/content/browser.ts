import type { FaqItem } from "./faq";

export type BrowserFeature = {
  icon: string;
  title: string;
  body: string;
  points: string[];
};

export const BROWSER_FEATURES: BrowserFeature[] = [
  {
    icon: "bi-chat-square-text",
    title: "Every new tab is a chat",
    body: "Open a tab and ask. Answers stream in with live web sources and inline citations, and your past chats sit in the sidebar.",
    points: ["Live web results with numbered citations", "Follow-ups keep the thread's context", "Type “ai” + Space in the address bar to ask from anywhere"],
  },
  {
    icon: "bi-person-check",
    title: "Your IgniteAI account, everywhere",
    body: "Sign in with your IgniteAI Studio account and your setup follows you: chats, AI preferences, keys and approvals.",
    points: ["API keys saved in your account work in the browser instantly", "Your account picture on the toolbar's profile button", "Chats show up in Studio's own Chat page"],
  },
  {
    icon: "bi-cpu",
    title: "Any AI — cloud or local",
    body: "Use your Studio account, bring a key for any of Studio's 12 providers, or run fully offline with Ollama, LM Studio or any OpenAI-compatible server.",
    points: ["Models discovered from your key — newest first", "Switches model automatically when one is busy or retired", "Cloud, Local or Auto, same as Studio"],
  },
  {
    icon: "bi-magic",
    title: "An assistant that can act",
    body: "Describe a task and the built-in agent clicks, types and navigates in your tab — step by step, in plain view.",
    points: ["Approve every action that changes a page", "Stop at any time", "Never enters passwords or payments on its own"],
  },
  {
    icon: "bi-layout-sidebar-reverse",
    title: "Ask about any page",
    body: "The side panel reads the page you're on, so you can summarize, explain, translate or pick out key points without copy-pasting.",
    points: ["Right-click: “Ask IgniteAI about…”", "Summarize a page in one click", "Optional web search alongside"],
  },
  {
    icon: "bi-fire",
    title: "IgniteAI Studio, all the way down",
    body: "Not just a red theme. The browser itself is built in Studio's design: tabs, address bar, menus and icons, as well as every IgniteAI page.",
    points: ["Active tab is a red Studio pill; crisp Studio corners", "Studio's icon set across the toolbar, menus and address bar", "Plus Jakarta Sans, dark-first, with light and system themes"],
  },
];

export const SYNC_ITEMS: { icon: string; label: string; detail: string }[] = [
  { icon: "bi-chat-left-text", label: "Chat history", detail: "Account chats appear in the browser and in Studio." },
  { icon: "bi-sliders", label: "AI preferences", detail: "Default provider & model, connection type, tone." },
  { icon: "bi-key", label: "API keys", detail: "Saved encrypted to your account, used server-side." },
  { icon: "bi-shield-check", label: "Agent approvals", detail: "Which assistant actions run without asking." },
  { icon: "bi-circle-half", label: "Theme", detail: "Dark, light or system." },
];

export const AGENT_STEPS: { icon: string; title: string; body: string }[] = [
  { icon: "bi-eye", title: "Reads the page", body: "Visible text plus a numbered map of buttons, links and fields." },
  { icon: "bi-lightbulb", title: "Plans one step", body: "Explains why, then proposes a single action." },
  { icon: "bi-hand-thumbs-up", title: "Waits for you", body: "Clicks, typing and navigation need your approval." },
  { icon: "bi-check2-circle", title: "Acts and checks", body: "Real mouse and keyboard input, then re-reads the result." },
];

export const BROWSER_PROVIDERS = [
  "IgniteAI Studio account",
  "Ollama",
  "LM Studio",
  "Groq",
  "OpenAI",
  "Azure OpenAI",
  "Google Gemini",
  "Mistral",
  "Cerebras",
  "OpenRouter",
  "Together AI",
  "GitHub Models",
  "Cohere",
  "Hugging Face",
  "Cloudflare Workers AI",
  "Any OpenAI-compatible server",
];

export const BROWSER_FAQ: FaqItem[] = [
  {
    question: "Is IgniteAI Browser built on Chromium?",
    answer:
      "Yes. Like Brave, Edge and Comet, it is built from the Chromium open-source project, so sites, extensions, DevTools and security updates work the way you expect. IgniteAI's features ship as a built-in component on top of Chromium.",
  },
  {
    question: "Do I need an IgniteAI Studio account?",
    answer:
      "No. Without an account you can chat with a local model or your own API key, and history stays on your device. Signing in with your IgniteAI Studio account adds sync: chats, AI preferences, keys and agent approvals follow you, and account chats also appear in Studio.",
  },
  {
    question: "Which AI models can it use?",
    answer:
      "Your IgniteAI Studio account; any of Studio's 12 cloud providers (Groq, OpenAI, Azure OpenAI, Gemini, Mistral, Cerebras, OpenRouter, Together, GitHub Models, Cohere, Hugging Face, Cloudflare Workers AI) with your own key; or local models through Ollama, LM Studio or any OpenAI-compatible server.",
  },
  {
    question: "Is the agent safe to use?",
    answer:
      "The agent only works in the tab you point it at, shows every step, and asks before anything that changes a page — clicking, typing or navigating. It treats page content as untrusted, won't enter passwords or payment details on its own, and you can stop it at any time.",
  },
  {
    question: "Where are my API keys stored?",
    answer:
      "Keys you add only in the browser are encrypted on your device (AES-256-GCM) and sent only to the provider they belong to. If you choose “Also save to my IgniteAI account”, the key is stored encrypted by Studio and used server-side — Studio never sends it back.",
  },
  {
    question: "Does it work with my self-hosted IgniteAI Studio?",
    answer:
      "Yes. Set your deployment's URL in Settings → Account → IgniteAI Studio server, then sign in with an account on that server.",
  },
];
