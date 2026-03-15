import { MoonStar, Sun } from "lucide-react"
import { useTheme } from "@/features/theme/ThemeProvider"
import { cn } from "@/shared/lib/utils"

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const isDark = theme === "dark"

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "group relative flex h-10 w-20 items-center rounded-full p-1 transition-all duration-300",
        isDark ? "bg-slate-800" : "bg-amber-100",
        "hover:ring-2 hover:ring-primary/40"
      )}
      aria-label="Переключить тему"
    >
      <div
        className={cn(
          "absolute left-1 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md transition-all duration-300",
          isDark ? "translate-x-10 bg-slate-700" : "translate-x-0"
        )}
      >
        {isDark ? (
          <MoonStar className="h-5 w-5 text-slate-300" />
        ) : (
          <Sun className="h-5 w-5 text-amber-600" />
        )}
      </div>
    </button>
  )
}