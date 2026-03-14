import { useTranslation } from "react-i18next";
import { Header } from "@/widgets/Header";
// import Footer from "@/widgets/Footer";
import { SchoolsList } from "@/features/schools/ui/SchoolsList";

export function HomePage() {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col min-h-screen">
      <main className="w-full">
        <h1 className="text-3xl md:text-4xl font-bold text-center pt-8 pb-4 px-4">
          {t("welcome")}
        </h1>
        {/* в header есть временно компоненты button,
              auth при нажатии button, и карточки, ну и оставление комментария*/}

        <Header />
        <br />
        <SchoolsList />
      </main>
      {/* <Footer /> */}
    </div>
  );
}
