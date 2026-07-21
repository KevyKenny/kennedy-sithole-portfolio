import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FolderKanban, Mail, Phone, Calendar } from "lucide-react";

import { Eyebrow, SiteContainer } from "@/components/site-container";
import { LinkedInIcon, PdfIcon } from "@/components/social-icon";
import { buttonVariants } from "@/components/ui/button";
import { home, person, projects } from "@/lib/content";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const featured = projects.filter((p) =>
    ["Sell Cattle", "TillMate"].includes(p.title)
  );
  const marqueeItems = [...home.marquee, ...home.marquee];

  return (
    <>
      <section className="relative overflow-hidden px-5 pb-20 pt-24 sm:px-8 sm:pb-[100px] sm:pt-[120px]">
        <div className="mx-auto max-w-[1200px] text-center">
          <div className="animate-fade-up mb-8 inline-flex items-center gap-2 rounded-full border border-white/12 bg-surface px-3.5 py-1.5 text-xs text-zinc-400">
            <span className="size-1.5 rounded-full bg-success shadow-[0_0_0_3px_rgba(52,211,153,0.2)]" />
            {home.badge}
          </div>

          <h1 className="animate-fade-up animation-delay-100 font-display text-[clamp(2.8rem,7vw,5rem)] font-bold leading-[1.02] tracking-[-0.03em]">
            {person.firstName}{" "}
            <span className="text-brand">{person.lastName}</span>
          </h1>

          <p className="animate-fade-up animation-delay-200 mt-4 font-display text-[clamp(1.2rem,2.5vw,1.6rem)] font-medium text-zinc-400">
            {home.role}
          </p>

          <p className="animate-fade-up animation-delay-200 mx-auto mt-2.5 max-w-[520px] text-muted-foreground">
            {home.subline}
          </p>

          <div className="animate-fade-up animation-delay-300 mt-11 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/projects"
              className={cn(
                buttonVariants({ size: "lg" }),
                "gap-2 shadow-[0_8px_24px_rgba(34,211,238,0.2)]"
              )}
            >
              <FolderKanban className="size-4" />
              View Projects
              <ArrowRight className="size-4" />
            </Link>
            <a
              href={person.cv}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "lg", variant: "secondary" }),
                "gap-2 border border-white/12 bg-elevated hover:border-brand"
              )}
            >
              <PdfIcon className="size-4" />
              Download CV
            </a>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ size: "lg", variant: "ghost" }),
                "gap-2 border border-border"
              )}
            >
              <Phone className="size-4" />
              Contact Me
            </Link>
          </div>

          <div className="animate-fade-up animation-delay-300 mx-auto mt-20 grid max-w-[820px] grid-cols-2 overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
            {home.stats.map((stat) => (
              <div
                key={stat.label}
                className="border-border bg-card px-3 py-6 text-center sm:border-r sm:last:border-r-0 [&:nth-child(odd)]:border-r sm:[&:nth-child(odd)]:border-r"
              >
                <div className="font-display text-3xl font-bold text-brand">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs tracking-wide text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card px-5 py-20 sm:px-8 sm:py-[100px]">
        <SiteContainer>
          <Eyebrow>Selected work</Eyebrow>
          <h2 className="font-display text-[clamp(1.7rem,3vw,2.2rem)] font-semibold tracking-tight">
            Featured projects
          </h2>
          <p className="mb-14 mt-3 max-w-md text-muted-foreground">
            A snapshot of what I&apos;ve shipped — full case studies on the Work
            page.
          </p>

          <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
            {featured.map((project) => {
              const mobilePair =
                project.type === "mobile" && project.images.length > 0
                  ? [
                      project.images[0],
                      project.images[project.images.length - 1],
                    ]
                  : [];

              return (
              <Link
                key={project.title}
                href="/projects"
                className="group overflow-hidden rounded-2xl border border-border bg-elevated transition-all duration-300 hover:-translate-y-1 hover:border-white/12"
              >
                {project.type === "mobile" ? (
                  <div className="relative flex h-[340px] items-center justify-center gap-3 bg-[radial-gradient(circle_at_50%_20%,#1a2634,#0c1929)] px-4 py-6 sm:gap-4 sm:px-6">
                    {mobilePair.map((src, index) => (
                      <div
                        key={src}
                        className="relative h-full w-[min(42%,160px)] overflow-hidden rounded-2xl border border-white/10 bg-[#0e1a26] shadow-[0_16px_40px_rgba(0,0,0,0.45)]"
                      >
                        <Image
                          src={src}
                          alt={`${project.title} screenshot ${index === 0 ? "first" : "last"}`}
                          fill
                          className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                          sizes="160px"
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="relative aspect-video bg-gradient-to-br from-[#0c1929] to-[#122335] p-5">
                    {project.images[0] ? (
                      <div className="relative size-full overflow-hidden rounded-xl">
                        <Image
                          src={project.images[0]}
                          alt={project.title}
                          fill
                          className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                          sizes="(max-width: 1024px) 100vw, 60vw"
                        />
                      </div>
                    ) : null}
                  </div>
                )}
                <div className="px-6 py-5">
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted-foreground">
                    {project.type === "mobile" ? "Mobile" : "Web"} ·{" "}
                    {project.technologies.slice(0, 3).join(", ")}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    {project.description.slice(0, 110)}…
                  </p>
                </div>
              </Link>
              );
            })}
          </div>
        </SiteContainer>
      </section>

      <div className="relative overflow-hidden py-14">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
        <div className="animate-marquee flex w-max gap-16">
          {marqueeItems.map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex items-center gap-2.5 whitespace-nowrap font-mono text-[0.95rem] text-muted-foreground"
            >
              {item}
              <span className="size-1 rounded-full bg-white/12" />
            </span>
          ))}
        </div>
      </div>

      <section className="px-5 py-20 sm:px-8 sm:py-[100px]">
        <SiteContainer>
          <Eyebrow>Recommendations</Eyebrow>
          <h2 className="font-display text-[clamp(1.7rem,3vw,2.2rem)] font-semibold tracking-tight">
            What people say
          </h2>
          <p className="mb-14 mt-3 max-w-md text-muted-foreground">
            If we&apos;ve built something together, I&apos;d love a few words on
            LinkedIn — they help the right teams find me.
          </p>
          <div className="grid gap-5 md:grid-cols-2">
            <a
              href="https://www.linkedin.com/in/kennedysithole15/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[180px] flex-col justify-center gap-4 rounded-2xl border border-dashed border-white/12 bg-card p-9 transition-colors hover:border-brand/40 hover:bg-card/80"
            >
              <span className="font-display text-4xl leading-none text-white/12">
                &ldquo;
              </span>
              <p className="text-sm text-zinc-400">
                Worked with me on a product or team? Leave a LinkedIn
                recommendation — I&apos;ll earn it.
              </p>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-brand">
                <LinkedInIcon className="size-3.5" />
                Recommend on LinkedIn →
              </span>
            </a>
            <a
              href="https://www.linkedin.com/in/kennedysithole15/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[180px] flex-col justify-center gap-4 rounded-2xl border border-dashed border-white/12 bg-card p-9 transition-colors hover:border-brand/40 hover:bg-card/80"
            >
              <span className="font-display text-4xl leading-none text-white/12">
                &ldquo;
              </span>
              <p className="text-sm text-zinc-400">
                Your take on how I ship, collaborate, and solve problems means
                more than a title on a resume.
              </p>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-brand">
                <LinkedInIcon className="size-3.5" />
                Share your experience →
              </span>
            </a>
          </div>
        </SiteContainer>
      </section>

      <section className="px-5 pb-20 sm:px-8 sm:pb-[100px]">
        <div className="mx-auto max-w-[1200px] rounded-3xl border border-border bg-gradient-to-br from-card to-[#0c1929] px-8 py-20 text-center">
          <h2 className="font-display text-[clamp(1.8rem,4vw,2.6rem)] font-semibold tracking-tight">
            Let&apos;s build something together.
          </h2>
          <div className="mt-7 flex flex-wrap justify-center gap-3.5">
            <Link
              href="/contact#schedule"
              className={cn(buttonVariants({ size: "lg" }), "gap-2")}
            >
              <Calendar className="size-4" />
              Schedule a Call
            </Link>
            <a
              href={`mailto:${person.email}`}
              className={cn(
                buttonVariants({ size: "lg", variant: "secondary" }),
                "gap-2 border border-white/12 bg-elevated"
              )}
            >
              <Mail className="size-4" />
              Send Email
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
