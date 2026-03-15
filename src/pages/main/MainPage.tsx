import { Button } from "@/shared/components/ui/button";
import { cn } from "@/shared/lib/utils";

export function MainPage() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-background antialiased">
      <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl grid-cols-1 gap-10 px-5 py-16 sm:px-6 md:py-20 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 xl:gap-20">
        <div className="flex flex-col justify-center items-center">
          <div className="flex flex-col gap-4 mb-8 lg:mb-10 text-center-mobile">
            <h2
              className={cn(
                "bg-linear-to-b from-foreground via-foreground/90 to-foreground/70 bg-clip-text",
                "text-mobile-xl font-black tracking-tight",
                "text-transparent",
              )}
            >
              Real-holat
            </h2>
            <p className="text-black text-mobile-base leading-snug tracking-wide text-center-mobile">
              Платформа для создания заявок на не решённые проблемы
            </p>
          </div>

          <div className="mt-10 flex-mobile-center gap-mobile-4">
            <a href={"/questions"}>
              <Button
                size="lg"
                className={cn(
                  "group btn-mobile-lg",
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
                "btn-mobile-lg",
                "border-border",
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
