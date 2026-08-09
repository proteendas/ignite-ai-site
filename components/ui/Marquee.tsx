type MarqueeProps = {
  items: string[];
  icon?: string;
  reverse?: boolean;
  slow?: boolean;
};

export default function Marquee({ items, icon = "bi-cpu", reverse = false, slow = false }: MarqueeProps) {
  const doubled = [...items, ...items];
  return (
    <div className="ig-marquee">
      <div
        className={`ig-marquee-track ${slow ? "animate-marquee-slow" : "animate-marquee"}`}
        style={reverse ? { animationDirection: "reverse" } : undefined}
      >
        {doubled.map((item, i) => (
          <span key={`${item}-${i}`} className="ig-pill">
            <i className={`bi ${icon} text-brand`} aria-hidden="true" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
