import type { Feature } from "@/lib/content/features";

export default function FeatureRow({ feature }: { feature: Feature }) {
  return (
    <div className="border-b border-line-soft py-6 last:border-0">
      <div className="mb-3 flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-tint text-brand">
          <i className={`bi ${feature.icon}`} aria-hidden="true" />
        </span>
        <h3 className="text-lg font-bold leading-tight text-ink">{feature.name}</h3>
      </div>
      <p className="mb-2 text-sm font-semibold text-brand">{feature.benefit}</p>
      <p className="text-sm leading-relaxed text-ink-mute">{feature.description}</p>
      {feature.tip ? (
        <p className="mt-3 flex gap-2 rounded-lg border border-line-soft bg-paper-warm p-3 text-xs leading-relaxed text-ink-mute">
          <i className="bi bi-lightbulb shrink-0 text-brand" aria-hidden="true" />
          <span>{feature.tip}</span>
        </p>
      ) : null}
    </div>
  );
}
