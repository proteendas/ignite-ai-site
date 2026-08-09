"use client";

import { useState } from "react";
import DashboardMockup from "@/components/mockups/DashboardMockup";
import ChatMockup from "@/components/mockups/ChatMockup";
import ContentGeneratorMockup from "@/components/mockups/ContentGeneratorMockup";

const STEPS = [
  {
    title: "Upload your documents",
    description: "Drop in PDFs, DOCX, TXT, or Markdown. IgniteAI parses, chunks, and embeds them automatically.",
  },
  {
    title: "Ask, grounded",
    description: "Chat against your documents with citations and similarity scores on every answer.",
  },
  {
    title: "Approve what it does",
    description: "Every agent action pauses for your Approve, Edit, or Cancel before anything executes.",
  },
  {
    title: "Ship the output",
    description: "Turn the same documents into on-brand social posts, emails, and blog drafts, ready to export.",
  },
];

export default function StepShowcase() {
  const [step, setStep] = useState(0);

  const visuals = [
    <DashboardMockup key="dashboard" />,
    <ChatMockup key="grounded" variant="grounded" />,
    <ChatMockup key="agent" variant="agent" />,
    <ContentGeneratorMockup key="content" />,
  ];

  return (
    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
      <ol className="space-y-2">
        {STEPS.map((s, i) => {
          const isActive = i === step;
          return (
            <li key={s.title}>
              <button
                type="button"
                onClick={() => setStep(i)}
                className={`w-full rounded-2xl px-5 py-4 text-left transition-colors duration-300 ${
                  isActive ? "bg-brand text-white" : "text-ink-soft hover:bg-bone"
                }`}
              >
                <span className={`mr-3 font-mono text-xs ${isActive ? "text-white/70" : "text-ink-faint"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-semibold">{s.title}</span>
                {isActive ? <p className="mt-2 pl-8 text-sm leading-relaxed text-white/85">{s.description}</p> : null}
              </button>
            </li>
          );
        })}
      </ol>
      <div>{visuals[step]}</div>
    </div>
  );
}
