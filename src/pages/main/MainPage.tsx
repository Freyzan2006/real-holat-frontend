import { Button } from "@/shared/components/ui/button";
import { cn } from "@/shared/lib/utils";

export function MainPage() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-background antialiased">
      <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl grid-cols-1 gap-10 px-5 py-16 sm:px-6 md:py-20 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 xl:gap-20">
        <div className="flex flex-col justify-center items-center">
          <div className="flex flex-col gap-4 mb-8 lg:mb-10 text-center">
            <h2
              className={cn(
                "bg-linear-to-b from-foreground via-foreground/90 to-foreground/70 bg-clip-text",
                "text-5xl font-black tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl",
                "text-transparent",
              )}
            >
              Real-holat
            </h2>
            <p className="text-black text-2xl leading-snug tracking-wide">
              Платформа для создания заявок на не решённые проблемы
            </p>
          </div>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
            <a href={"/questions"}>
              <Button
                size="lg"
                className={cn(
                  "group h-13 sm:h-14 rounded-full px-8 sm:px-10 text-base sm:text-lg",
                  "bg-primary text-primary-foreground hover:bg-primary/90",
                  "shadow-lg shadow-primary/20 hover:shadow-primary/30",
                  "transition-all duration-300",
                )}
              >
                Оставить заявку
              </Button>
            </a>

            <Button
              size="lg"
              variant="outline"
              className={cn(
                "h-13 sm:h-14 rounded-full border-border px-8 sm:px-10 text-base sm:text-lg",
                "bg-background/60 backdrop-blur-sm",
                "hover:bg-accent hover:text-accent-foreground",
                "transition-all duration-300",
              )}
            >
              Посмотреть дашборд
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
