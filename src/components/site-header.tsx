"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navLinks, person } from "@/lib/content";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-[18px] sm:px-8">
        <Link
          href="/"
          className="font-display text-[1.05rem] font-bold tracking-tight transition-opacity hover:opacity-90"
        >
          Kennedy<span className="text-brand">.</span>dev
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative text-[0.92rem] font-medium text-zinc-400 transition-colors hover:text-foreground",
                  active &&
                    "text-foreground after:absolute after:inset-x-0 after:-bottom-5 after:h-0.5 after:bg-brand"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "gap-1.5 border-white/12 bg-transparent hover:border-brand hover:bg-brand/10"
            )}
          >
            <Phone className="size-3.5" />
            Contact
          </Link>
        </div>

        <Sheet>
          <SheetTrigger
            className={cn(
              buttonVariants({ variant: "ghost", size: "icon" }),
              "md:hidden"
            )}
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="right" className="border-border bg-card">
            <SheetHeader>
              <SheetTitle className="font-display text-left">
                {person.firstName}
                <span className="text-brand">.</span>dev
              </SheetTitle>
            </SheetHeader>
            <nav className="mt-8 flex flex-col gap-4 px-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-lg font-medium text-zinc-300 transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className={cn(buttonVariants(), "mt-4 gap-2")}
              >
                <Phone className="size-4" />
                Contact
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
