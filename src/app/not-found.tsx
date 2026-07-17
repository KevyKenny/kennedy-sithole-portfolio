import Link from "next/link";
import { ArrowLeft, Home, Phone } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <section className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-5 py-24 text-center sm:px-8 sm:py-32">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_600px_320px_at_50%_20%,rgba(34,211,238,0.12),transparent_60%)]"
        aria-hidden
      />

      <p className="relative mb-4 font-mono text-xs font-medium uppercase tracking-[0.14em] text-brand">
        Error 404
      </p>

      <h1 className="relative font-display text-[clamp(4rem,14vw,7.5rem)] font-bold leading-none tracking-[-0.04em] text-foreground">
        Lost<span className="text-brand">.</span>
      </h1>

      <p className="relative mt-5 max-w-md text-base text-muted-foreground sm:text-lg">
        This page doesn&apos;t exist. Let&apos;s get you back to
        something that does.
      </p>

      <div className="relative mt-10 flex flex-wrap items-center justify-center gap-3">
        <Link href="/" className={cn(buttonVariants({ size: "lg" }), "gap-2")}>
          <Home className="size-4" />
          Back home
        </Link>
        <Link
          href="/projects"
          className={cn(
            buttonVariants({ size: "lg", variant: "secondary" }),
            "gap-2 border border-white/12 bg-elevated"
          )}
        >
          <ArrowLeft className="size-4 rotate-180" />
          View work
        </Link>
        <Link
          href="/contact"
          className={cn(
            buttonVariants({ size: "lg", variant: "ghost" }),
            "gap-2 border border-border"
          )}
        >
          <Phone className="size-4" />
          Contact
        </Link>
      </div>
    </section>
  );
}
