"use client";

import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";

import { getCalBookingUrl, getCalEmbedPath } from "@/lib/cal";
import { buttonVariants } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

export function CalBooking({ className }: { className?: string }) {
  const calPath = getCalEmbedPath();
  const bookingUrl = getCalBookingUrl();

  useEffect(() => {
    if (!calPath) return;

    void (async () => {
      const cal = await getCalApi();
      cal("ui", {
        theme: "dark",
        styles: { branding: { brandColor: "#22d3ee" } },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, [calPath]);

  if (!calPath || !bookingUrl) {
    return (
      <div
        className={cn(
          "rounded-2xl border border-dashed border-white/12 bg-card p-8 text-center",
          className
        )}
      >
        <p className="text-sm text-muted-foreground">
          Calendar booking isn&apos;t configured yet. Add{" "}
          <code className="font-mono text-brand">NEXT_PUBLIC_CAL_LINK</code> to
          your environment.
        </p>
      </div>
    );
  }

  return (
    <div
      id="schedule"
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-card",
        className
      )}
    >
      <div className="border-b border-border px-6 py-5">
        <h2 className="font-display text-xl font-semibold">Schedule a call</h2>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Pick a free slot Mon–Fri. Times sync with my Cal.com availability.
        </p>
      </div>

      <div className="min-h-[560px] w-full px-2 py-2 sm:px-3 sm:py-3">
        <Cal
          calLink={calPath}
          style={{ width: "100%", height: "100%", minHeight: "540px" }}
          config={{
            layout: "month_view",
            theme: "dark",
          }}
        />
      </div>

      <div className="border-t border-border px-6 py-4 text-center">
        <a
          href={bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "gap-2 border-white/12"
          )}
        >
          <Calendar className="size-3.5" />
          Open in Cal.com
        </a>
      </div>
    </div>
  );
}
