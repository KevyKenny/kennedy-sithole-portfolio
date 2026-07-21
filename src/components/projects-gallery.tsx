"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { projects } from "@/lib/content";
import { cn } from "@/lib/utils";

type Filter = "all" | "web" | "mobile";
type Project = (typeof projects)[number];

const SLIDE_INTERVAL_MS = 3500;

function ProjectImageSlideshow({
  images,
  title,
  variant = "web",
}: {
  images: string[];
  title: string;
  variant?: "web" | "mobile";
}) {
  const [index, setIndex] = useState(0);
  const canSlide = images.length >= 2;

  useEffect(() => {
    if (!canSlide) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % images.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(id);
  }, [canSlide, images.length]);

  if (images.length === 0) return null;

  return (
    <div className="relative size-full">
      {images.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={`${title} screenshot ${i + 1}`}
          fill
          className={cn(
            "object-contain transition-opacity duration-700 ease-in-out",
            variant === "web" ? "p-1 sm:p-1" : "p-0",
            i === index ? "opacity-100" : "opacity-0"
          )}
          sizes={
            variant === "mobile"
              ? "180px"
              : "(max-width: 1024px) 100vw, 50vw"
          }
          priority={i === 0}
        />
      ))}

      {canSlide ? (
        <div
          className={cn(
            "absolute inset-x-0 z-10 flex justify-center gap-1.5",
            variant === "mobile" ? "bottom-1.5" : "bottom-2.5"
          )}
          aria-hidden
        >
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Show image ${i + 1}`}
              onClick={() => setIndex(i)}
              className={cn(
                "size-1.5 rounded-full transition-colors",
                i === index ? "bg-brand" : "bg-white/35 hover:bg-white/55"
              )}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  return (
    <div className="flex flex-col p-7 sm:p-8">
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <h2 className="font-display text-xl font-semibold">{project.title}</h2>
        <span className="font-mono text-xs text-muted-foreground">
          {project.timeframe}
        </span>
      </div>
      <p className="mb-4 text-sm text-zinc-400">{project.description}</p>
      <div className="mb-4 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-border px-2.5 py-1 font-mono text-[0.72rem] text-zinc-400"
          >
            {tech}
          </span>
        ))}
      </div>
      <p className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Key features
      </p>
      <ul className="mb-6 space-y-1.5">
        {project.features.map((feature) => (
          <li
            key={feature}
            className="relative pl-4 text-sm text-zinc-400 before:absolute before:left-0 before:text-brand before:content-['•']"
          >
            {feature}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap gap-3">
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ size: "sm" }), "gap-1.5")}
        >
          {project.link ? "Live Demo" : "Coming Soon"} <ExternalLink className="size-3.5" />
        </a>
      </div>
    </div>
  );
}

export function ProjectsGallery() {
  const [filter, setFilter] = useState<Filter>("all");

  const web = projects.filter((p) => p.type === "web");
  const mobile = projects.filter((p) => p.type === "mobile");
  const counts = {
    all: projects.length,
    web: web.length,
    mobile: mobile.length,
  };

  const showWeb = filter === "all" || filter === "web";
  const showMobile = filter === "all" || filter === "mobile";

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2">
        {(
          [
            ["all", `All · ${counts.all}`],
            ["web", `Web · ${counts.web}`],
            ["mobile", `Mobile · ${counts.mobile}`],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            className={cn(
              "rounded-lg border px-3.5 py-2 font-mono text-xs transition-colors",
              filter === key
                ? "border-brand bg-brand/10 text-brand"
                : "border-border text-muted-foreground hover:border-white/12 hover:text-foreground"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {showWeb ? (
        <section className="mb-16">
          <div className="mb-8 flex items-center gap-4">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              ▢ Web Applications
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="space-y-8">
            {web.map((project) => (
              <article
                key={project.title}
                className="grid overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-white/12 lg:grid-cols-2"
              >
                <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-[#0c1929] to-[#122335] lg:aspect-auto lg:min-h-[320px]">
                  <ProjectImageSlideshow
                    images={project.images}
                    title={project.title}
                    variant="web"
                  />
                </div>
                <ProjectDetails project={project} />
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {showMobile ? (
        <section className="pb-8">
          <div className="mb-8 flex items-center gap-4">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              ▤ Mobile Applications
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="space-y-8">
            {mobile.map((project) => (
              <article
                key={project.title}
                className="grid overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-white/12 lg:grid-cols-2"
              >
                <div className="flex items-center justify-center bg-[radial-gradient(circle_at_50%_20%,#1a2634,#0c1929)] px-6 py-10 lg:min-h-[320px]">
                  <div className="relative h-[380px] w-[190px] overflow-hidden rounded-[28px] border-[7px] border-[#2a2a2e] bg-[#0a1018] shadow-[0_24px_48px_rgba(0,0,0,0.5)]">
                    <div className="absolute inset-[2px] overflow-hidden rounded-[20px]">
                      <ProjectImageSlideshow
                        images={project.images}
                        title={project.title}
                        variant="mobile"
                      />
                    </div>
                  </div>
                </div>
                <ProjectDetails project={project} />
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
