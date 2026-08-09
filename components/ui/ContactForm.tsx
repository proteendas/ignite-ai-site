"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "done" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      message: String(data.get("message") || ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("done");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="ig-card p-8 text-center sm:p-10">
        <i className="bi bi-check-circle mb-4 block text-4xl text-brand" aria-hidden="true" />
        <p className="text-lg font-semibold text-ink">Message sent.</p>
        <p className="mt-2 text-sm text-ink-mute">Thanks for reaching out — we&apos;ll reply as soon as we can.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="ig-meta mb-2 block">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full rounded-lg border border-line bg-paper-warm px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-brand"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="email" className="ig-meta mb-2 block">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full rounded-lg border border-line bg-paper-warm px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-brand"
            placeholder="you@company.com"
          />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="ig-meta mb-2 block">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full resize-none rounded-lg border border-line bg-paper-warm px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-brand"
          placeholder="What are you trying to build with IgniteAI Studio?"
        />
      </div>
      {status === "error" ? (
        <p role="alert" className="text-sm text-brand">
          Something went wrong — please email us directly instead.
        </p>
      ) : null}
      <button type="submit" disabled={status === "loading"} className="btn btn-primary btn-lg disabled:opacity-60">
        <i className="bi bi-send" aria-hidden="true" />
        <span>{status === "loading" ? "Sending…" : "Send message"}</span>
      </button>
    </form>
  );
}
