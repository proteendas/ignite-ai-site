"use client";

import { useState } from "react";
import DashboardMockup from "@/components/mockups/DashboardMockup";
import ChatMockup from "@/components/mockups/ChatMockup";
import ContentGeneratorMockup from "@/components/mockups/ContentGeneratorMockup";
import SettingsMockup from "@/components/mockups/SettingsMockup";

const SCREENS = [
  { key: "dashboard", icon: "bi-grid-1x2-fill", label: "Dashboard" },
  { key: "grounded", icon: "bi-chat-quote", label: "Grounded Chat" },
  { key: "agent", icon: "bi-robot", label: "Agent Approval" },
  { key: "content", icon: "bi-magic", label: "Content Generator" },
  { key: "settings", icon: "bi-gear", label: "Settings" },
] as const;

type ScreenKey = (typeof SCREENS)[number]["key"];

export default function MockupDock() {
  const [active, setActive] = useState<ScreenKey>("dashboard");

  return (
    <div>
      <div className="mb-8">
        {active === "dashboard" ? <DashboardMockup /> : null}
        {active === "grounded" ? <ChatMockup variant="grounded" /> : null}
        {active === "agent" ? <ChatMockup variant="agent" /> : null}
        {active === "content" ? <ContentGeneratorMockup /> : null}
        {active === "settings" ? <SettingsMockup /> : null}
      </div>
      <div className="ig-dock" role="tablist" aria-label="Studio screens">
        {SCREENS.map((screen) => (
          <button
            key={screen.key}
            type="button"
            role="tab"
            onClick={() => setActive(screen.key)}
            className={`ig-dock-item ${active === screen.key ? "is-active" : ""}`}
            aria-label={screen.label}
            aria-selected={active === screen.key}
          >
            <span className="ig-dock-label">{screen.label}</span>
            <i className={`bi ${screen.icon}`} aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );
}
