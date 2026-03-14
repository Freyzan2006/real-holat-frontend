import { useTranslation } from "react-i18next";
import { Header } from "@/widgets/Header";
import Footer from "@/widgets/Footer";
import { Container } from "@/shared/components/ui/container";
import { useNavigate } from "react-router-dom";
import { Button } from "@/shared/components/ui/button";
import { TextareaButton } from "@/widgets/TextareaButton";

export function HomePage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  return (
    <>
      <Header />
      <main className="w-full">
        <Container className="flex flex-col">
          <h1 className="text-3xl md:text-4xl font-bold text-center pt-8 pb-4 px-4">
            {t("welcome")}
          </h1>
          {/* в header есть временно компоненты button,
              auth при нажатии button, и карточки, ну и оставление комментария*/}
          {/* button ui */}
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-2 w-full sm:w-auto">
            <Button
              variant="outline"
              onClick={() => navigate("/auth")}
              className="w-full sm:w-auto"
            >
              {t("login")}
            </Button>
            <Button variant="outline" className="w-full sm:w-auto">
              {t("complaint")}
            </Button>
            <Button variant="outline" className="w-full sm:w-auto">
              {t("comment")}
            </Button>
          </div>
          <div className="mt-4 container mx-auto">
            {/* comment */}
            <TextareaButton />
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
