import Link from "next/link";

type Variant = "primary" | "dark" | "ghost" | "ghost-deep";
type Size = "sm" | "md" | "lg";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: string;
  iconTrailing?: string;
  className?: string;
  "aria-label"?: string;
};

const VARIANT_CLASS: Record<Variant, string> = {
  primary: "btn-primary",
  dark: "btn-dark",
  ghost: "btn-ghost",
  "ghost-deep": "btn-ghost-deep",
};

const SIZE_CLASS: Record<Size, string> = {
  sm: "btn-sm",
  md: "",
  lg: "btn-lg",
};

export default function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  icon,
  iconTrailing,
  className = "",
  ...rest
}: ButtonProps) {
  const classes = ["btn", VARIANT_CLASS[variant], SIZE_CLASS[size], className].filter(Boolean).join(" ");
  const isExternal = /^https?:\/\//.test(href) || href.startsWith("mailto:");

  const content = (
    <>
      {icon ? <i className={`bi ${icon}`} aria-hidden="true" /> : null}
      <span>{children}</span>
      {iconTrailing ? <i className={`bi ${iconTrailing}`} aria-hidden="true" /> : null}
    </>
  );

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noreferrer noopener" className={classes} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {content}
    </Link>
  );
}
