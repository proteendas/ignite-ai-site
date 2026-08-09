export default function MockupFrame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="ig-card overflow-hidden">
      <div className="flex items-center gap-2 border-b border-line-soft bg-paper-warm px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-brand/70" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink-faint/40" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink-faint/40" aria-hidden="true" />
        <span className="ig-meta ml-2 truncate">{title}</span>
      </div>
      <div className="bg-paper">{children}</div>
    </div>
  );
}
