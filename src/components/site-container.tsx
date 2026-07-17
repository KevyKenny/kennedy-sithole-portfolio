import { cn } from "@/lib/utils";

export function SiteContainer({
  children,
  className,
  narrow = false,
}: {
  children: React.ReactNode;
  className?: string;
  narrow?: boolean;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-8",
        narrow ? "max-w-[900px]" : "max-w-[1200px]",
        className
      )}
    >
      {children}
    </div>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-brand">
      {children}
    </p>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
  align?: "left" | "center";
}) {
  return (
    <header
      className={cn(
        "px-5 pb-12 pt-16 sm:px-8 sm:pt-[70px]",
        align === "center" && "text-center"
      )}
    >
      <SiteContainer narrow={align === "center"}>
        <div className="animate-fade-up">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            {title}
          </h1>
          {description ? (
            <p
              className={cn(
                "mt-3.5 max-w-xl text-muted-foreground",
                align === "center" && "mx-auto"
              )}
            >
              {description}
            </p>
          ) : null}
          {children}
        </div>
      </SiteContainer>
    </header>
  );
}
