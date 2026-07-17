import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, Target, Layers, Phone } from "lucide-react";

import { AboutGallery } from "@/components/about-gallery";
import { PageHeader, SiteContainer } from "@/components/site-container";
import { PdfIcon, SocialIcon } from "@/components/social-icon";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { about, person, social } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
};

const valueIcons = [Sparkles, Target, Layers];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About" title="About me" />

      <SiteContainer className="grid gap-14 pb-24 lg:grid-cols-[300px_1fr] lg:gap-[60px]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Avatar className="mb-6 size-[180px] border-2 border-white/12 shadow-[0_0_0_6px_rgba(34,211,238,0.06)]">
            <AvatarImage src={person.avatar} alt={person.name} />
            <AvatarFallback className="bg-gradient-to-br from-[#122335] to-[#0c1929] font-display text-4xl font-bold text-brand">
              {person.firstName[0]}
              {person.lastName[0]}
            </AvatarFallback>
          </Avatar>

          <h2 className="font-display text-[1.3rem] font-semibold">
            {person.name}
          </h2>
          <p className="mt-1 text-[0.92rem] text-zinc-400">{person.role}</p>

          <div className="mt-4 mb-5 flex items-center gap-2 text-sm text-muted-foreground">
            <span className="size-1.5 rounded-full bg-success" />
            {person.location}
          </div>

          <div className="mb-6 flex flex-wrap gap-2">
            {person.languages.map((lang) => (
              <Badge
                key={lang}
                variant="outline"
                className="rounded-full border-border font-mono text-[0.76rem] font-normal text-zinc-400"
              >
                {lang}
              </Badge>
            ))}
          </div>

          <div className="flex gap-3">
            {social
              .filter((s) => ["GitHub", "LinkedIn", "Email"].includes(s.name))
              .map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  aria-label={item.name}
                  className="flex size-[38px] items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-brand hover:text-brand"
                >
                  <SocialIcon name={item.name} />
                </a>
              ))}
          </div>
        </aside>

        <div>
          <h2 className="mb-5 font-display text-[1.6rem] font-semibold tracking-tight">
            Introduction
          </h2>
          {about.intro.map((paragraph) => (
            <p
              key={paragraph.slice(0, 24)}
              className="mb-4 max-w-[640px] text-zinc-400"
            >
              {paragraph}
            </p>
          ))}

          <div className="my-11 grid gap-4 sm:grid-cols-2">
            {about.facts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-[14px] border border-border bg-card p-[22px] transition-colors hover:border-white/12"
              >
                <p className="mb-2 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted-foreground">
                  {fact.label}
                </p>
                <p className="font-semibold">{fact.value}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">{fact.sub}</p>
              </div>
            ))}
          </div>

          <h2 className="mb-5 font-display text-[1.6rem] font-semibold tracking-tight">
            How I work
          </h2>
          <div className="mb-14 grid gap-[18px] md:grid-cols-3">
            {about.values.map((value, index) => {
              const Icon = valueIcons[index] ?? Sparkles;
              return (
                <div
                  key={value.title}
                  className="rounded-[14px] border border-border bg-surface px-[22px] py-[26px]"
                >
                  <div className="mb-3.5 flex size-[38px] items-center justify-center rounded-[10px] bg-brand/10 text-brand">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="mb-1.5 text-[0.95rem] font-semibold">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-3.5">
            <Link href="/contact" className={cn(buttonVariants(), "gap-2")}>
              <Phone className="size-4" />
              Get in touch
            </Link>
            <a
              href={person.cv}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "gap-2 border-white/12"
              )}
            >
              <PdfIcon className="size-4" />
              Download CV
            </a>
          </div>

          <AboutGallery />
        </div>
      </SiteContainer>
    </>
  );
}
