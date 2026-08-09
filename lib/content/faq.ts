export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQ: FaqItem[] = [
  {
    question: "Is IgniteAI Studio really free?",
    answer:
      "Yes. IgniteAI Studio itself is free and open, self-hosted software — there's no license fee and no seat-based pricing. The only cost you'll see is whatever your chosen LLM provider charges for API usage, and several supported providers (Groq for chat, Google Gemini for embeddings) have workable free tiers on their own.",
  },
  {
    question: "How do I get it running?",
    answer:
      "The supported path is Docker Compose: copy .env.example to .env, add at least one chat provider key and one embeddings key, generate a NEXTAUTH_SECRET and ENCRYPTION_KEY, and run docker compose up. A production overlay adds a Caddy reverse proxy for a single-instance deployment like the live demo above.",
  },
  {
    question: "Where does my data go?",
    answer:
      "Nowhere but your own deployment. Documents, chat threads, generated content, and usage logs live in your SQLite database and Chroma vector store — both are Docker volumes you own. Provider API keys and third-party connections (GitHub, Gmail) are AES-256-GCM encrypted at rest and only ever decrypted server-side at call time.",
  },
  {
    question: "Which AI providers are supported?",
    answer:
      "Twelve, for chat: Groq, OpenAI, Azure OpenAI, Mistral, Cerebras, OpenRouter, Together, GitHub Models, Google Gemini, Cohere, HuggingFace, and Cloudflare Workers AI, all behind one provider-agnostic adapter with automatic failover. Embeddings default to Google Gemini with HuggingFace as a fallback. Ollama is supported as a fully local, offline provider for both chat and embeddings.",
  },
  {
    question: "Can I use my own API keys instead of the server's?",
    answer:
      "Yes — Settings → API Keys lets you paste a per-provider key that's encrypted at rest and automatically takes precedence over any server-configured key for that provider, with no other configuration needed.",
  },
  {
    question: "What happens if the agent's action is risky?",
    answer:
      "Nothing external executes without your approval. Every proposed agent action — filing a GitHub issue, sending an email — pauses the loop and shows you the exact payload for Approve, Edit, or Cancel. Write actions like sending email can never be set to auto-approve; only read-only tools can be, and that's off by default.",
  },
  {
    question: "Is there a team or admin view?",
    answer:
      "Not today, by design. IgniteAI Studio is currently a single-account-per-user tool: Observability, documents, and threads are scoped entirely to the signed-in user, with no admin role or global dashboard. A permissioned shared-workspace mode is on the roadmap as an exploration, not a committed feature yet.",
  },
  {
    question: "What if I don't want to use a cloud LLM at all?",
    answer:
      "Set Connection Type to Local in Settings and point IgniteAI at a local Ollama server — chat and embeddings both run offline with zero API keys and zero per-token cost. Auto mode prefers local and only falls back to a cloud provider if Ollama is unreachable.",
  },
  {
    question: "My document says 'failed' after uploading — what do I do?",
    answer:
      "Check that the file is one of the supported types (PDF, DOCX, TXT, Markdown) and under 20MB, and that at least one embeddings provider is configured with a valid key. Failed documents record a specific reason rather than a generic error — that reason is shown in the Documents list.",
  },
  {
    question: "Can I extend it with my own agent tools?",
    answer:
      "Yes. The tool registry is designed for exactly that: a new tool is one file (name, description, read/write side-effect, a zod input schema, and an execute function) plus one registry entry — the ReAct loop itself never has to change.",
  },
];
