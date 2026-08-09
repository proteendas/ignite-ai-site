export type EnvVar = {
  name: string;
  required: boolean;
  note: string;
};

export const PROVIDER_ENV: { provider: string; envVar: string; note: string }[] = [
  { provider: "Groq", envVar: "GROQ_API_KEY", note: "Chat only — free, very fast. The default provider." },
  { provider: "OpenAI", envVar: "OPENAI_API_KEY", note: "Chat." },
  { provider: "Azure OpenAI", envVar: "AZURE_OPENAI_API_KEY + AZURE_OPENAI_ENDPOINT", note: "Chat via your Azure deployment." },
  { provider: "Mistral", envVar: "MISTRAL_API_KEY", note: "Chat." },
  { provider: "Cerebras", envVar: "CEREBRAS_API_KEY", note: "Chat." },
  { provider: "OpenRouter", envVar: "OPENROUTER_API_KEY", note: "Chat; free-tier models available." },
  { provider: "Together", envVar: "TOGETHER_API_KEY", note: "Chat." },
  { provider: "GitHub Models", envVar: "GITHUB_MODELS_TOKEN", note: "Chat; free with a GitHub account." },
  { provider: "Google Gemini", envVar: "GOOGLE_GEMINI_API_KEY", note: "Chat and embeddings (default embeddings provider)." },
  { provider: "Cohere", envVar: "COHERE_API_KEY", note: "Chat." },
  { provider: "HuggingFace", envVar: "HUGGINGFACE_API_KEY", note: "Chat and embeddings (fallback embeddings provider)." },
  { provider: "Cloudflare Workers AI", envVar: "CLOUDFLARE_WORKERS_AI_TOKEN + CLOUDFLARE_ACCOUNT_ID", note: "Chat." },
  { provider: "Ollama (local)", envVar: "OLLAMA_BASE_URL", note: "Chat and embeddings, fully offline — no key needed." },
];

export const CORE_ENV: EnvVar[] = [
  { name: "AI_PROVIDER", required: false, note: "Preferred chat provider id (e.g. groq). Unset auto-selects the first configured provider by priority." },
  { name: "EMBEDDINGS_PROVIDER", required: false, note: "gemini (default) | huggingface | ollama. Independent of the chat provider." },
  { name: "VECTOR_DB_PROVIDER", required: false, note: "chroma — the only fully wired vector store today; faiss / azure-ai-search are stubs." },
  { name: "CHROMA_URL", required: true, note: "Where the app reaches Chroma. In Docker Compose this resolves to the chroma service automatically." },
  { name: "SQLITE_PATH", required: true, note: "SQLite file path. On a named Docker volume in Compose so data survives restarts." },
  { name: "NEXTAUTH_SECRET", required: true, note: "Session signing secret. Generate with openssl rand -base64 32." },
  { name: "NEXTAUTH_URL", required: true, note: "The public URL your deployment is served from (e.g. your EC2 host or domain)." },
  { name: "ENCRYPTION_KEY", required: true, note: "AES-256-GCM key for per-user API keys and connections. Rotating it invalidates all stored keys." },
  { name: "GOOGLE_CLIENT_ID / SECRET", required: false, note: "Optional Google OAuth sign-in — only rendered if set." },
  { name: "GITHUB_CLIENT_ID / SECRET", required: false, note: "Optional GitHub OAuth sign-in — only rendered if set." },
];
