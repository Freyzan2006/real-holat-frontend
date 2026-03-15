import { Container } from "@/shared/components/ui/container";
import { NavBar } from "@/widgets/NavBar";

export function Header() {
  return (
    <header className="fixed inset-x-3 top-3 z-50 mx-auto max-w-7xl transition-all duration-300 scale-100 opacity-100 rounded-2xl border border-white/15 bg-white/35 dark:bg-black/35 backdrop-blur-2xl backdrop-saturate-180 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.12)] dark:shadow-[0_12px_40px_-8px_rgba(0,0,0,0.6)]">
      <Container>
        <NavBar />
      </Container>
    </header>
  );
}
