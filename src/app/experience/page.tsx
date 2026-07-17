import type { Metadata } from "next";
import Image from "next/image";
import { MapPin } from "lucide-react";

import { PageHeader, SiteContainer } from "@/components/site-container";
import { experience, person } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Experience",
  description: `Professional experience of ${person.name}`,
};

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Career"
        title="Work experience"
        description="Three years building production software — from first commit to shipping features end to end."
        align="center"
      />

      <SiteContainer narrow className="pb-28">
        <div className="relative">
          <div
            className="absolute bottom-8 left-10 top-10 hidden w-px bg-gradient-to-b from-brand via-border to-transparent sm:block"
            aria-hidden
          />

          <ol className="space-y-0">
            {experience.map((job, index) => (
              <li
                key={`${job.company}-${job.role}-${job.timeframe}`}
                className={cn(
                  "relative grid gap-6 py-10 sm:grid-cols-[5rem_1fr] sm:gap-8",
                  index !== experience.length - 1 && "border-b border-border/80"
                )}
              >
                <div className="relative z-10 flex justify-start sm:justify-center">
                  <div
                    className={cn(
                      "flex size-20 items-center justify-center overflow-hidden rounded-2xl border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.35)]",
                      job.logoBg,
                      job.current && "ring-2 ring-brand/30 ring-offset-2 ring-offset-background"
                    )}
                  >
                    <Image
                      src={job.logo}
                      alt={`${job.company} logo`}
                      width={80}
                      height={80}
                      className="size-full object-contain p-2"
                      priority={index === 0}
                    />
                  </div>
                </div>

                <div className="min-w-0">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="font-display text-xl font-semibold tracking-tight sm:text-[1.35rem]">
                          {job.company}
                        </h2>
                        {job.current ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-success/12 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-wider text-success">
                            <span className="size-1.5 rounded-full bg-success" />
                            Current
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 text-[0.98rem] text-zinc-300">{job.role}</p>
                    </div>

                    <div className="shrink-0 sm:pt-1 sm:text-right">
                      <p className="font-mono text-sm text-brand">{job.timeframe}</p>
                      {job.location ? (
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-muted-foreground sm:justify-end">
                          <MapPin className="size-3" />
                          {job.location}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {job.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border/80 bg-surface/60 px-2.5 py-1 font-mono text-[0.72rem] text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ul className="mt-6 space-y-3.5">
                    {job.achievements.map((item) => (
                      <li
                        key={item.slice(0, 48)}
                        className="relative pl-5 text-[0.94rem] leading-[1.7] text-zinc-400 before:absolute before:left-0 before:top-[0.55em] before:text-muted-foreground before:content-['—']"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </SiteContainer>
    </>
  );
}
