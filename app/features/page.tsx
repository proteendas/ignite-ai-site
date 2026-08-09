import type { Metadata } from "next";
import Reveal from "@/components/layout/Reveal";
import Button from "@/components/ui/Button";
import DemoButton from "@/components/ui/DemoButton";
import FeatureRow from "@/components/ui/FeatureRow";
import DashboardMockup from "@/components/mockups/DashboardMockup";
import ChatMockup from "@/components/mockups/ChatMockup";
import ContentGeneratorMockup from "@/components/mockups/ContentGeneratorMockup";
import SettingsMockup from "@/components/mockups/SettingsMockup";
import { FEATURES } from "@/lib/content/features";
import { SITE } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Features",
  description: "Every IgniteAI Studio capability — grounded chat, human-in-the-loop agents, content generation, and the infrastructure underneath.",
};

type MockupKey = "chat-grounded" | "chat-agent" | "content" | "settings" | "dashboard";

function renderMockup(key: MockupKey) {
  switch (key) {
    case "chat-grounded":
      return <ChatMockup variant="grounded" />;
    case "chat-agent":
      return <ChatMockup variant="agent" />;
    case "content":
      return <ContentGeneratorMockup />;
    case "settings":
      return <SettingsMockup />;
    case "dashboard":
    default:
      return <DashboardMockup />;
  }
}

const GROUPS: { tag: string; blurb: string; mockup: MockupKey }[] = [
  {
    tag: "Core",
    blurb: "The chat experience — grounded by default, routed intelligently, and never silently wrong.",
    mockup: "chat-grounded",
  },
  {
    tag: "Agentic",
    blurb: "The same chat surface, given the power to act — always behind your explicit approval.",
    mockup: "chat-agent",
  },
  {
    tag: "Content",
    blurb: "Turn what you've already ingested into copy that's ready to publish.",
    mockup: "content",
  },
  {
    tag: "Infrastructure",
    blurb: "The plumbing that makes self-hosting practical: providers, keys, and guardrails.",
    mockup: "settings",
  },
  {
    tag: "Insights",
    blurb: "See what the studio is doing, and what it's costing, at a glance.",
    mockup: "dashboard",
  },
  {
    tag: "Experience",
    blurb: "The details that make day one — and every day after — smoother.",
    mockup: "dashboard",
  },
];

export default function FeaturesPage() {
  return (
    <>
      <section className="ig-container pb-12 pt-6 sm:pb-16 sm:pt-10">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="ig-label justify-center">Features</span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="ig-display mt-6 text-[clamp(34px,6vw,58px)]">Every capability, in one self-hosted studio</h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="ig-lead mx-auto mt-5 max-w-2xl text-base sm:text-lg">
              Twelve capabilities, grouped the way they actually show up in the product — grounded chat, an
              approval-gated agent, content generation, and the infrastructure that makes self-hosting realistic.
            </p>
          </Reveal>
          <Reveal delay={200} className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <DemoButton size="lg" />
            <Button href="/how-to-use" variant="ghost" size="lg" iconTrailing="bi-arrow-right">
              See it in use
            </Button>
          </Reveal>
        </div>
      </section>

      {GROUPS.map((group, i) => {
        const groupFeatures = FEATURES.filter((f) => f.tag === group.tag);
        const reverse = i % 2 === 1;
        return (
          <section key={group.tag} className={`ig-section-tight ${i % 2 === 1 ? "bg-paper-warm" : ""}`}>
            <div className="ig-container">
              <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
                <Reveal direction={reverse ? "right" : "left"} className={`lg:sticky lg:top-28 ${reverse ? "lg:order-2" : "lg:order-1"}`}>
                  {renderMockup(group.mockup)}
                </Reveal>
                <div className={reverse ? "lg:order-1" : "lg:order-2"}>
                  <Reveal>
                    <span className="ig-label">{group.tag}</span>
                  </Reveal>
                  <Reveal delay={80}>
                    <p className="ig-lead mt-4 max-w-lg text-base">{group.blurb}</p>
                  </Reveal>
                  <div className="mt-4">
                    {groupFeatures.map((feature, j) => (
                      <Reveal key={feature.slug} delay={j * 60}>
                        <FeatureRow feature={feature} />
                      </Reveal>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <section className="ig-container pb-24 sm:pb-32">
        <Reveal direction="scale">
          <div className="ig-deep-panel flex flex-col items-center gap-6 p-8 text-center sm:p-14">
            <h2 className="max-w-xl text-[clamp(26px,4.5vw,42px)] font-extrabold leading-tight text-white">
              See every one of these running for real
            </h2>
            <p className="max-w-lg text-white/70">
              The live demo runs the exact build described above — no sandboxed subset, no watered-down version.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <DemoButton size="lg" />
              <Button href={SITE.githubUrl} variant="ghost-deep" size="lg" icon="bi-github">
                Read the source
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
