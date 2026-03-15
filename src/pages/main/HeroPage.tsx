// @/features/components/hero-section.tsx
import { Button } from "@/shared/components/ui/button";
import { cn } from "@/shared/lib/utils";

interface HeroSectionProps {
  title?: string;
  subtitle?: string;
  primaryCtaText?: string;
  secondaryCtaText?: string;
  className?: string;
}

export function HeroPage({
  title = "Помогите государству узнать правду",
  subtitle = "Оставьте жалобу, прикрепите фото и мы поможем вам решить проблему в вашей школе, детском саду или поликлинике",
  primaryCtaText = "Оставить жалобу",
  secondaryCtaText = "Посмотреть отчёты",
  className,
}: HeroSectionProps) {
  return (
    <section
      className={cn(
        "relative min-h-[70vh] flex flex-col justify-center",
        "bg-gradient-to-b from-background via-background to-muted/30",
        "overflow-hidden",
        className,
      )}
    >
      {/* Очень лёгкий декоративный фон */}
      <div className="absolute inset-0 opacity-[0.01] dark:opacity-[0.025] pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_60%,var(--color-primary),transparent_45%)]/7" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,var(--color-primary),transparent_50%)]/5" />
      </div>

      <div className="relative container px-5 sm:px-6 md:px-10 lg:px-12 xl:px-16 py-14 sm:py-16 md:py-24 lg:py-32 mx-auto">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center space-y-8 sm:space-y-10 md:space-y-12 lg:space-y-14">
          <h1
            className={cn(
              "text-3xl xs:text-3.5xl sm:text-4.5xl md:text-5xl lg:text-6xl xl:text-7xl",
              "font-semibold tracking-tight leading-[1.08] sm:leading-[1.05]",
              "bg-gradient-to-br from-foreground via-foreground/92 to-foreground/75 bg-clip-text text-transparent",
            )}
          >
            {title}
          </h1>

          <p
            className={cn(
              "text-base sm:text-lg md:text-xl lg:text-2xl",
              "text-muted-foreground max-w-2xl lg:max-w-3xl",
              "leading-relaxed font-light",
            )}
          >
            {subtitle}
          </p>

          <div className="flex flex-col xs:flex-row gap-4 sm:gap-6 pt-4 sm:pt-6 md:pt-10 w-full xs:w-auto">
            <Button
              size="lg"
              className={cn(
                "h-11 xs:h-12 sm:h-13 md:h-14",
                "px-7 sm:px-9 md:px-11",
                "text-base sm:text-lg font-medium",
                "rounded-xl shadow-md",
                "bg-primary text-primary-foreground",
                "hover:bg-primary/90 hover:shadow-lg",
                "active:scale-[0.98] transition-all duration-200",
              )}
            >
              {primaryCtaText}
            </Button>

            <Button
              variant="outline"
              size="lg"
              className={cn(
                "h-11 xs:h-12 sm:h-13 md:h-14",
                "px-7 sm:px-9 md:px-11",
                "text-base sm:text-lg font-medium",
                "rounded-xl border-border/70",
                "hover:bg-primary/10 hover:text-primary hover:border-primary/40",
                "active:bg-primary/15",
                "bg-background/60 backdrop-blur-sm",
                "transition-all duration-200",
              )}
            >
              {secondaryCtaText}
            </Button>
          </div>
        </div>
      </div>

      {/* Мягкий fade внизу */}
      <div className="absolute bottom-0 left-0 right-0 h-16 sm:h-20 md:h-24 lg:h-32 bg-linear-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}
