/* eslint-disable @next/next/no-img-element -- static screenshots, no image optimizer needed */

/**
 * The hero product shot: real IgniteAI Browser screenshots inside a Liquid
 * Glass browser frame, over the ember field — with the assistant panel
 * floating on top.
 */
export default function BrowserShowcase() {
  return (
    <div className="relative isolate mx-auto w-full max-w-[1180px]">
      <div className="ig-ember-field" aria-hidden="true">
        <span className="ig-ember ig-ember-a" />
        <span className="ig-ember ig-ember-b" />
        <span className="ig-ember ig-ember-c" />
      </div>

      <div className="ig-glass ig-glass-deep relative overflow-hidden rounded-[22px] p-2 sm:rounded-[28px] sm:p-2.5">
        {/* Window chrome */}
        <div className="relative z-[2] flex items-center gap-3 px-2 pb-2.5 pt-1 sm:px-3">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          </div>
          <div className="hidden items-center gap-1.5 sm:flex">
            <span className="ig-glass-chip inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-[11.5px] font-semibold text-white">
              <img src="/browser/logo.svg" alt="" className="h-3.5 w-3.5 rounded-[4px]" />
              New Tab
            </span>
            <span className="inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-[11.5px] text-white/55">
              <i className="bi bi-globe2" aria-hidden="true" /> docs.ignite.ai
            </span>
          </div>
          <div className="ig-glass-chip mx-auto flex h-8 min-w-0 max-w-[460px] flex-1 items-center gap-2 rounded-full px-3.5 text-[12px] text-white/60">
            <i className="bi bi-stars text-brand-soft" aria-hidden="true" />
            <span className="truncate">Ask IgniteAI or type a URL</span>
          </div>
          <span className="ig-glass-chip hidden h-8 w-8 items-center justify-center rounded-full text-brand-soft sm:inline-flex" aria-hidden="true">
            <i className="bi bi-layout-sidebar-reverse" />
          </span>
        </div>
        {/* Page */}
        <img
          src="/browser/01-newtab-home-dark.jpg"
          alt="IgniteAI Browser new tab: a chat composer with suggestions and a sidebar of past chats"
          width={1600}
          height={1012}
          className="relative z-[2] block w-full rounded-[14px] sm:rounded-[18px]"
        />
      </div>

      {/* Floating assistant panel */}
      <div className="ig-glass ig-glass-deep absolute -bottom-10 right-3 z-[3] hidden w-[24%] min-w-[210px] overflow-hidden rounded-[22px] p-1.5 md:block lg:-right-6">
        <img
          src="/browser/08-panel-agent-approval.jpg"
          alt="Assistant side panel in Agent mode asking to approve typing into a search box"
          width={781}
          height={1600}
          className="relative z-[2] block w-full rounded-[17px] object-cover object-top"
          style={{ aspectRatio: "420 / 560" }}
        />
      </div>
    </div>
  );
}
