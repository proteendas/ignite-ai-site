"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site-config";
import DemoButton from "@/components/ui/DemoButton";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [condensed, setCondensed] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <div
        className={`mx-auto flex max-w-[1180px] items-center justify-between gap-3 rounded-full border px-4 py-2.5 transition-all duration-300 sm:px-5 ${
          condensed ? "border-line bg-paper/85 shadow-ig backdrop-blur-xl" : "border-transparent bg-transparent"
        }`}
      >
        <Link href="/" className="flex shrink-0 items-center gap-2.5 text-base font-extrabold tracking-tight text-ink sm:text-lg">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-black">
            <i className="bi bi-fire text-base text-brand" aria-hidden="true" />
          </span>
          <span className="hidden xs:inline">{SITE.name}</span>
        </Link>

        <nav className="hidden items-center gap-5 xl:flex xl:gap-7" aria-label="Primary">
          {SITE.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors hover:text-brand ${
                pathname === item.href ? "text-brand" : "text-ink-soft"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <ThemeToggle />
          <DemoButton size="sm" />
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <i className={`bi ${open ? "bi-x-lg" : "bi-list"}`} aria-hidden="true" />
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-nav" className="mx-auto mt-2 max-w-[1180px] rounded-2xl border border-line bg-paper p-4 shadow-ig xl:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            {SITE.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`border-b border-line-soft py-3 text-base font-medium last:border-0 ${
                  pathname === item.href ? "text-brand" : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <DemoButton size="md" className="mt-4 w-full justify-center" />
        </div>
      ) : null}
    </header>
  );
}
