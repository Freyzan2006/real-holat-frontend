import { Header } from "@/widgets/Header";
// import {MainPage} from "../main/MainPage";
import { HeroPage } from "../main/HeroPage";
import { SchoolsList } from "@/features/schools/ui/SchoolsList";
import MapPage from "../maps/MapPage";
import { Dashboard } from "@/features/dashboard/Dashboard";
// import Footer from "@/widgets/Footer";

export function HomePage() {
  return (
    <>
      <Header />
      {/* <MainPage /> */}
      <HeroPage />
      <MapPage />
      <SchoolsList />
      {/* <Footer /> */}
      <Dashboard />
    </>
  );
}
