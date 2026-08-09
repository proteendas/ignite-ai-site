export default function CodeBlock({ children, label }: { children: string; label?: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
      {label ? (
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
          <span className="h-2 w-2 rounded-full bg-brand/70" aria-hidden="true" />
          <span className="h-2 w-2 rounded-full bg-white/20" aria-hidden="true" />
          <span className="h-2 w-2 rounded-full bg-white/20" aria-hidden="true" />
          <span className="ig-meta ml-2 !text-white/40">{label}</span>
        </div>
      ) : null}
      <pre className="overflow-x-auto p-4 text-[12.5px] leading-relaxed text-white/90 sm:text-[13px]">
        <code className="font-mono">{children}</code>
      </pre>
    </div>
  );
}
