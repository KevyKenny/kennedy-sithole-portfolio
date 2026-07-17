import type { Metadata } from "next";
import { Braces, Layers, Database, Wrench, Sparkles } from "lucide-react";

import { PageHeader, SiteContainer } from "@/components/site-container";
import { person, skills } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Skills",
  description: `Technical skills of ${person.name}`,
};

const tierStyles = {
  Expert: "text-brand",
  Advanced: "text-[#fbbf24]",
  Proficient: "text-success",
  Familiar: "text-muted-foreground",
  expert: "bg-brand",
  advanced: "bg-[#fbbf24]",
  proficient: "bg-success",
  familiar: "bg-muted-foreground",
} as const;

function SkillBars({
  items,
}: {
  items: { name: string; tier: string; level: number }[];
}) {
  return (
    <div className="space-y-6">
      {items.map((skill) => (
        <div key={skill.name}>
          <div className="mb-2.5 flex items-baseline justify-between gap-4">
            <span className="text-[0.95rem] font-medium text-zinc-200">
              {skill.name}
            </span>
            <span
              className={cn(
                "shrink-0 font-mono text-[0.7rem] uppercase tracking-wider",
                tierStyles[skill.tier as keyof typeof tierStyles] ??
                  "text-muted-foreground"
              )}
            >
              {skill.tier}
            </span>
          </div>
          <div className="h-1 overflow-hidden rounded-full bg-elevated">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand to-brand-2"
              style={{ width: `${skill.level}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function SkillChips({
  items,
}: {
  items: {
    name: string;
    tier: "expert" | "advanced" | "proficient" | "familiar";
  }[];
}) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {items.map((item) => (
        <span
          key={item.name}
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface/50 px-3.5 py-2 font-mono text-[0.8rem] text-zinc-400 transition-colors hover:border-brand/40 hover:bg-brand/[0.06] hover:text-foreground"
        >
          <span
            className={cn("size-1.5 rounded-full", tierStyles[item.tier])}
          />
          {item.name}
        </span>
      ))}
    </div>
  );
}

export default function SkillsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Toolbox"
        title="Technical skills"
        description="Languages, frameworks, AI tooling, and infrastructure I use to ship production software."
        align="center"
      >
        <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 font-mono text-[0.78rem] text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <span className="size-2 rounded-[2px] bg-brand" /> Expert
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="size-2 rounded-[2px] bg-[#fbbf24]" /> Advanced
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="size-2 rounded-[2px] bg-success" /> Proficient
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="size-2 rounded-[2px] bg-muted-foreground" /> Familiar
          </span>
        </div>
      </PageHeader>

      <SiteContainer className="pb-28">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
          <section className="bg-card p-7 sm:p-9">
            <h2 className="mb-8 flex items-center gap-2.5 font-display text-[1.1rem] font-semibold tracking-tight">
              <Braces className="size-4 text-brand" />
              Languages
            </h2>
            <SkillBars items={skills.languages} />
          </section>

          <section className="bg-card p-7 sm:p-9">
            <h2 className="mb-8 flex items-center gap-2.5 font-display text-[1.1rem] font-semibold tracking-tight">
              <Layers className="size-4 text-brand" />
              Frameworks & runtimes
            </h2>
            <SkillBars items={skills.frameworks} />
          </section>

          <section className="bg-card p-7 sm:p-9 md:col-span-2">
            <h2 className="mb-7 flex items-center gap-2.5 font-display text-[1.1rem] font-semibold tracking-tight">
              <Sparkles className="size-4 text-brand" />
              AI & intelligent products
            </h2>
            <SkillChips items={skills.ai} />
          </section>

          <section className="bg-card p-7 sm:p-9 md:col-span-2">
            <h2 className="mb-7 flex items-center gap-2.5 font-display text-[1.1rem] font-semibold tracking-tight">
              <Database className="size-4 text-brand" />
              Databases & cloud
            </h2>
            <SkillChips items={skills.databases} />
          </section>

          <section className="bg-card p-7 sm:p-9 md:col-span-2">
            <h2 className="mb-7 flex items-center gap-2.5 font-display text-[1.1rem] font-semibold tracking-tight">
              <Wrench className="size-4 text-brand" />
              Tooling & QA
            </h2>
            <SkillChips items={skills.tooling} />
          </section>
        </div>
      </SiteContainer>
    </>
  );
}
