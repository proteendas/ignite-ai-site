import Button from "./Button";
import { SITE } from "@/lib/site-config";

type DemoButtonProps = {
  variant?: "primary" | "dark" | "ghost" | "ghost-deep";
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
};

/**
 * The single, reusable "Live Demo" CTA — every instance across the site
 * points at the same running deployment so the link only has to change once.
 */
export default function DemoButton({ variant = "primary", size = "md", label = "Live Demo", className = "" }: DemoButtonProps) {
  return (
    <Button href={SITE.demoUrl} variant={variant} size={size} icon="bi-play-circle-fill" className={className} aria-label={`${label} — open the IgniteAI Studio live demo`}>
      {label}
    </Button>
  );
}
