"use client";

import { useState } from "react";
import ChatMockup from "@/components/mockups/ChatMockup";
import SettingsMockup from "@/components/mockups/SettingsMockup";

type PillarKey = "grounded" | "agent" | "provider";

const PILLARS: { key: PillarKey; icon: string; title: string; description: string }[] = [
  {
    key: "grounded",
    icon: "bi-shield-check",
    title: "Grounded by default",
    description:
      "Every answer runs retrieval first. Grounded mode is the default, not an opt-in — if nothing relevant turns up, IgniteAI says so instead of guessing.",
  },
  {
    key: "agent",
    icon: "bi-hand-index-thumb",
    title: "Human-in-the-loop agent",
    description:
      "Agent mode can read your GitHub repos and draft your emails — but every external action pauses for your Approve, Edit, or Cancel before it fires.",
  },
  {
    key: "provider",
    icon: "bi-plug",
    title: "Provider-agnostic, BYO-key",
    description:
      "Twelve chat providers plus fully offline Ollama sit behind one adapter with automatic failover. Bring your own encrypted key, or run with none at all.",
  },
];

export default function PillarTabs() {
  const [active, setActive] = useState<PillarKey>("grounded");

  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
      <div className="space-y-3">
        {PILLARS.map((pillar) => {
          const isActive = pillar.key === active;
          return (
            <button
              key={pillar.key}
              type="button"
              onClick={() => setActive(pillar.key)}
              className={`w-full rounded-2xl border p-5 text-left transition-colors ${
                isActive ? "border-brand bg-brand-tint" : "border-line-soft bg-bone hover:border-line-hover"
              }`}
            >
              <span
                className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                  isActive ? "bg-brand text-white" : "bg-paper-warm text-brand"
                }`}
              >
                <i className={`bi ${pillar.icon}`} aria-hidden="true" />
              </span>
              <p className="mb-1 font-bold text-ink">{pillar.title}</p>
              <p className="text-sm leading-relaxed text-ink-mute">{pillar.description}</p>
            </button>
          );
        })}
      </div>
      <div>
        {active === "grounded" ? <ChatMockup variant="grounded" /> : null}
        {active === "agent" ? <ChatMockup variant="agent" /> : null}
        {active === "provider" ? <SettingsMockup /> : null}
      </div>
    </div>
  );
}
