import type { Feature } from "@/lib/content/features";

export default function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  return (
    <div className="ig-card ig-card-hover relative flex h-full flex-col p-7 md:p-8">
      <div className="mb-6 flex items-start justify-between">
        <span className="font-serif text-3xl italic font-medium text-brand">{String(index + 1).padStart(2, "0")}</span>
        <span className="ig-meta">{feature.tag}</span>
      </div>
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-tint text-brand">
        <i className={`bi ${feature.icon} text-xl`} aria-hidden="true" />
      </div>
      <h3 className="mb-3 text-xl font-bold tracking-tight text-ink">{feature.name}</h3>
      <p className="mb-3 text-sm font-semibold text-brand">{feature.benefit}</p>
      <p className="text-sm leading-relaxed text-ink-mute">{feature.description}</p>
      {feature.tip ? (
        <p className="mt-4 flex gap-2 rounded-lg border border-line-soft bg-paper-warm p-3 text-xs leading-relaxed text-ink-mute">
          <i className="bi bi-lightbulb shrink-0 text-brand" aria-hidden="true" />
          <span>{feature.tip}</span>
        </p>
      ) : null}
    </div>
  );
}
