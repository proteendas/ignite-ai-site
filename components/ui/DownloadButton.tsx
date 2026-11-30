"use client";

import { useEffect, useState } from "react";
import type { BrowserDownload, Platform } from "@/lib/downloads";

function detectPlatform(): Platform | null {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const p = (nav.userAgentData?.platform || navigator.platform || navigator.userAgent).toLowerCase();
  if (/android|iphone|ipad|ipod|cros/.test(navigator.userAgent.toLowerCase())) return null;
  if (p.includes("mac")) return "mac";
  if (p.includes("win")) return "win";
  if (p.includes("linux")) return "linux";
  return null;
}

/**
 * Primary download CTA. Renders a neutral "Download" link to #download on the
 * server, then — after hydration — targets the visitor's OS when a link for it
 * is configured.
 */
export default function DownloadButton({
  downloads,
  size = "lg",
  className = "",
}: {
  downloads: BrowserDownload[];
  size?: "md" | "lg";
  className?: string;
}) {
  const [target, setTarget] = useState<BrowserDownload | null>(null);

  useEffect(() => {
    const platform = detectPlatform();
    const match = downloads.find((d) => d.platform === platform && d.url);
    setTarget(match ?? null);
  }, [downloads]);

  const classes = `btn btn-primary ${size === "lg" ? "btn-lg" : ""} ${className}`;

  if (target?.url) {
    return (
      <a href={target.url} className={classes} rel="noopener">
        <i className={`bi ${target.icon}`} aria-hidden="true" />
        <span>Download for {target.label}</span>
      </a>
    );
  }
  return (
    <a href="#download" className={classes}>
      <i className="bi bi-download" aria-hidden="true" />
      <span>Download IgniteAI Browser</span>
    </a>
  );
}
