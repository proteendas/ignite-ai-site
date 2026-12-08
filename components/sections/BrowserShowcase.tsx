/* eslint-disable @next/next/no-img-element -- static screenshots, no image optimizer needed */

/**
 * The hero product shot: real IgniteAI Browser screenshots inside a frame
 * drawn like the browser's own IgniteAI Studio-style tab strip and toolbar,
 * with the assistant panel floating on top.
 */
export default function BrowserShowcase() {
  return (
    <div className="relative isolate mx-auto w-full max-w-[1180px]">

      <div className="ig-glass ig-glass-deep relative overflow-hidden rounded-[22px] p-2 sm:rounded-[28px] sm:p-2.5">
        {/* Window chrome: IgniteAI Browser's own tab strip and toolbar (Windows) */}
        <div className="relative z-[2] px-1.5 pt-0.5 sm:px-2" aria-hidden="true">
          {/* Tab strip */}
          <div className="flex items-center gap-1.5 pb-1.5">
            <span className="inline-flex h-7 min-w-0 max-w-[210px] flex-1 items-center gap-2 rounded-lg bg-[#210B0B] px-2.5 text-[11.5px] font-semibold text-[#ff4d4d] ring-1 ring-inset ring-[#5C0A0A]">
              <img src="/browser/logo.svg" alt="" className="h-3.5 w-3.5 rounded-[4px]" />
              <span className="truncate">IgniteAI</span>
              <i className="bi bi-x-lg ml-auto text-[10px]" />
            </span>
            <span className="hidden h-7 min-w-0 max-w-[210px] flex-1 items-center gap-2 rounded-lg px-2.5 text-[11.5px] text-white/55 sm:inline-flex">
              <i className="bi bi-globe2" />
              <span className="truncate">docs.ignite.ai</span>
              <i className="bi bi-x-lg ml-auto text-[10px]" />
            </span>
            <i className="bi bi-plus-lg px-1.5 text-[13px] text-white/60" />
            <span className="ml-auto hidden items-center gap-4 pr-1.5 text-[12px] text-white/55 sm:flex">
              <i className="bi bi-chevron-down" />
              <i className="bi bi-dash-lg" />
              <i className="bi bi-square text-[10px]" />
              <i className="bi bi-x-lg" />
            </span>
          </div>
          {/* Toolbar */}
          <div className="flex items-center gap-1 pb-2">
            <span className="hidden items-center gap-3 px-1.5 text-[14px] text-white/60 sm:flex">
              <i className="bi bi-arrow-left" />
              <i className="bi bi-arrow-right" />
              <i className="bi bi-arrow-clockwise" />
              <i className="bi bi-house" />
            </span>
            <div className="mx-1.5 flex h-8 min-w-0 flex-1 items-center gap-2 rounded-lg bg-white/[0.06] px-3 text-[12px] text-white/60 ring-1 ring-inset ring-white/10">
              <i className="bi bi-search text-white/50" />
              <span className="truncate">Ask IgniteAI or type a URL</span>
            </div>
            <span className="hidden items-center gap-3 px-1.5 text-[14px] text-white/60 sm:flex">
              <i className="bi bi-puzzle" />
              <i className="bi bi-download" />
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#ed1515] to-[#c40e0e] text-[9.5px] font-bold text-white">
                AL
              </span>
              <i className="bi bi-three-dots-vertical" />
            </span>
          </div>
        </div>
        {/* Page */}
        <img
          src="/browser/01-newtab-home-dark.jpg"
          alt="IgniteAI Browser new tab: a chat composer with suggestions and a sidebar of past chats"
          width={1600}
          height={1000}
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
