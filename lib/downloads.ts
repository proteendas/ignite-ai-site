/**
 * IgniteAI Browser download links. Windows defaults to the newest GitHub
 * release (the "latest" link always serves the most recent published build).
 * Any platform can be overridden at build time in .env.local (see
 * .env.example); Google Drive share links are rewritten to Drive's
 * direct-download form so the button starts a download instead of opening the
 * Drive preview page.
 */

export type Platform = "mac" | "win" | "linux";

export type BrowserDownload = {
  platform: Platform;
  label: string;
  icon: string;
  detail: string;
  requirements: string;
  url: string | null;
  /** Optional second download (e.g. the portable build). */
  alternate?: { label: string; url: string } | null;
};

/** Turns a Drive share/open link into a direct-download link; other URLs pass through unchanged. */
export function toDirectDownload(raw: string | undefined): string | null {
  const url = raw?.trim();
  if (!url) return null;
  const id = /drive\.google\.com\/file\/d\/([^/?#]+)/.exec(url)?.[1] ?? (/drive\.google\.com\/(?:open|uc)\?(?:.*&)?id=([^&#]+)/.exec(url)?.[1]);
  return id ? `https://drive.google.com/uc?export=download&id=${id}` : url;
}

// NEXT_PUBLIC_* values are inlined at build time, so they must be referenced literally.
const FALLBACK = process.env.NEXT_PUBLIC_BROWSER_DOWNLOAD_URL;

/** Chromium version the published builds are based on (asset names include it). */
export const CHROMIUM_VERSION = "159.0.8154.34";

const RELEASES = "https://github.com/proteendas/ignite-ai-browser/releases";
const LATEST_WIN_INSTALLER = `${RELEASES}/latest/download/IgniteAI-Browser-${CHROMIUM_VERSION}-win-x64-installer.exe`;
const LATEST_WIN_PORTABLE = `${RELEASES}/latest/download/IgniteAI-Browser-${CHROMIUM_VERSION}-win-x64-portable.zip`;
export const RELEASES_URL = RELEASES;

export const BROWSER_VERSION = process.env.NEXT_PUBLIC_BROWSER_VERSION?.trim() || CHROMIUM_VERSION;

export const BROWSER_DOWNLOADS: BrowserDownload[] = [
  {
    platform: "mac",
    label: "macOS",
    icon: "bi-apple",
    detail: "Apple Silicon · .dmg",
    requirements: "A recent macOS on Apple Silicon. Native Liquid Glass window frame on macOS 26+.",
    url: toDirectDownload(process.env.NEXT_PUBLIC_BROWSER_DOWNLOAD_MAC || FALLBACK),
  },
  {
    platform: "win",
    label: "Windows",
    icon: "bi-windows",
    detail: "64-bit · installer (.exe)",
    requirements: "Windows 10 or 11, 64-bit. Prefer not to install? Use the portable .zip.",
    url: toDirectDownload(process.env.NEXT_PUBLIC_BROWSER_DOWNLOAD_WIN || FALLBACK || LATEST_WIN_INSTALLER),
    alternate: { label: "Portable .zip", url: LATEST_WIN_PORTABLE },
  },
  {
    platform: "linux",
    label: "Linux",
    icon: "bi-ubuntu",
    detail: "x64 · .tar.gz",
    requirements: "Ubuntu 22.04+, Debian 12+, Fedora 38+ or similar.",
    url: toDirectDownload(process.env.NEXT_PUBLIC_BROWSER_DOWNLOAD_LINUX || FALLBACK),
  },
];
