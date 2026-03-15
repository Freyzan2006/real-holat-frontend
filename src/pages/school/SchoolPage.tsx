import { useParams, Link } from "react-router-dom";
import { useSchool } from "@/features/schools/hooks/useSchool";
import { ReviewForm } from "@/features/schools/ui/ReviewForm";
import { ReviewsList } from "@/features/schools/ui/ReviewsList";
import { SchoolPreviewImage } from "@/features/schools/ui/SchoolPreviewImage";
import { Header } from "@/widgets/Header";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { Skeleton } from "@/shared/components/ui/skeleton";
import {
  MapPin,
  Building2,
  Users,
  Calendar,
  Wifi,
  Zap,
  Droplets,
  Dumbbell,
  UtensilsCrossed,
  ArrowLeft,
  School,
  Wrench,
} from "lucide-react";

const FIELD_LABELS: Record<string, string> = {
  shaxsiy: "Личный",
  umuman_yuq: "Отсутствует",
  gisht: "Кирпич",
  sport_zal_umuman_yuq: "Спортзал отсутствует",
  aktiv_zal_umuman_yuq: "Актовый зал отсутствует",
  oshhona_umuman_yuq: "Столовая отсутствует",
  elektr_bor: "Есть электричество",
  vodoprovod_suvi: "Водопровод",
  kran_orqali: "Через кран",
  yuq_remont: "Без ремонта",
  sport_zal_bor: "Есть",
  aktiv_zal_bor: "Есть",
  oshhona_bor: "Есть",
};

function humanize(val: string): string {
  return FIELD_LABELS[val] ?? val;
}

function SchoolDetailSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-48 w-full rounded-xl" />
      <Skeleton className="h-8 w-2/3" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-24 rounded-xl" />
        ))}
      </div>
    </div>
  );
}

interface InfoItemProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
}

function InfoItem({ icon, label, value }: InfoItemProps) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 text-muted-foreground shrink-0">{icon}</div>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium">{value}</p>
      </div>
    </div>
  );
}

export function SchoolPage() {
  const { id } = useParams<{ id: string }>();
  const schoolId = Number(id);
  const { data: school, isLoading, isError } = useSchool(schoolId);

  return (
    <>
      <Header />
      <main className="max-w-4xl mx-auto px-4 pt-24 pb-12 space-y-8">
        <Button
          variant="ghost"
          size="sm"
          nativeButton={false}
          render={<Link to="/" />}
        >
          <ArrowLeft className="w-4 h-4" />
          Назад к списку
        </Button>

        {isLoading ? (
          <SchoolDetailSkeleton />
        ) : isError || !school ? (
          <div className="text-center py-20 text-destructive">
            <p className="text-lg font-medium">Школа не найдена</p>
            <p className="text-sm text-muted-foreground mt-1">
              Проверьте правильность ID или вернитесь к списку
            </p>
          </div>
        ) : (
          <>
            <SchoolPreviewImage src={null} alt={school.name} />

            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                {school.name}
              </h1>
              {school.nameRu && (
                <p className="text-muted-foreground text-sm mt-1">
                  {school.nameRu}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-2 mt-3">
                <Badge variant="outline">ID: {school.id}</Badge>
                <Badge variant="outline">UID: {school.uid}</Badge>
                <Badge variant="outline">ИНН: {school.inn}</Badge>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <School className="w-5 h-5" />
                  Информация о школе
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InfoItem
                    icon={<MapPin className="w-4 h-4" />}
                    label="Регион"
                    value={school.region}
                  />
                  <InfoItem
                    icon={<Building2 className="w-4 h-4" />}
                    label="Район"
                    value={school.district}
                  />
                  <InfoItem
                    icon={<Users className="w-4 h-4" />}
                    label="Учеников / Вместимость"
                    value={`${school.totalStudents} / ${school.capacity}`}
                  />
                  <InfoItem
                    icon={<Calendar className="w-4 h-4" />}
                    label="Год постройки"
                    value={school.constructionYear}
                  />
                  <InfoItem
                    icon={<Wifi className="w-4 h-4" />}
                    label="Интернет"
                    value={`${humanize(school.internet)} (${humanize(school.internetConnectionType)})`}
                  />
                  <InfoItem
                    icon={<Zap className="w-4 h-4" />}
                    label="Электричество"
                    value={humanize(school.electricityDuringDay)}
                  />
                  <InfoItem
                    icon={<Droplets className="w-4 h-4" />}
                    label="Водоснабжение"
                    value={`${humanize(school.drinkingWaterSource)}, ${humanize(school.indoorWater)}`}
                  />
                  <InfoItem
                    icon={<Dumbbell className="w-4 h-4" />}
                    label="Спортзал"
                    value={humanize(school.sportHallStatus)}
                  />
                  <InfoItem
                    icon={<UtensilsCrossed className="w-4 h-4" />}
                    label="Столовая"
                    value={humanize(school.canteenStatus)}
                  />
                  <InfoItem
                    icon={<Wrench className="w-4 h-4" />}
                    label="Капитальный ремонт"
                    value={humanize(school.capitalRepair)}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Что обещано сделать</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {school.sportHallStatus.includes("yuq") && (
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
                      <Dumbbell className="w-4 h-4 text-amber-600" />
                      <span className="text-sm">Строительство спортзала</span>
                    </div>
                  )}
                  {school.activityHallStatus.includes("yuq") && (
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
                      <Building2 className="w-4 h-4 text-amber-600" />
                      <span className="text-sm">Строительство актового зала</span>
                    </div>
                  )}
                  {school.canteenStatus.includes("yuq") && (
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
                      <UtensilsCrossed className="w-4 h-4 text-amber-600" />
                      <span className="text-sm">Открытие столовой</span>
                    </div>
                  )}
                  {school.internetConnectionType.includes("yuq") && (
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
                      <Wifi className="w-4 h-4 text-amber-600" />
                      <span className="text-sm">Подключение интернета</span>
                    </div>
                  )}
                  {school.capitalRepair.includes("yuq") && (
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
                      <Wrench className="w-4 h-4 text-amber-600" />
                      <span className="text-sm">Капитальный ремонт</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <ReviewForm schoolId={schoolId} />

            <ReviewsList schoolId={schoolId} />
          </>
        )}
      </main>
    </>
  );
}
