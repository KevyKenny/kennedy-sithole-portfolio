import Link from "next/link";

import { SocialIcon } from "@/components/social-icon";
import { person, social } from "@/lib/content";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border px-5 py-12 sm:px-8">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
        <p className="text-sm text-muted-foreground">
          © {year} {person.name}
        </p>

        <div className="flex flex-wrap gap-7">
          <Link
            href="/about"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            About
          </Link>
          <Link
            href="/projects"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Work
          </Link>
          <Link
            href="/experience"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Experience
          </Link>
          <Link
            href="/contact"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Contact
          </Link>
        </div>

        <div className="flex gap-4">
          {social
            .filter((item) => item.name !== "CV")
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
                className="flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-brand hover:text-brand"
              >
                <SocialIcon name={item.name} />
              </a>
            ))}
        </div>
      </div>
    </footer>
  );
}
