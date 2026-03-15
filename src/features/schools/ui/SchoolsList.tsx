import { useSchools } from "../hooks/useSchools";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { MapPin, Building2, Hash } from "lucide-react";

// Skeleton-карточка во время загрузки
const SchoolCardSkeleton = () => (
  <Card className="border border-border">
    <CardHeader className="pb-2">
      <Skeleton className="h-5 w-3/4" />
    </CardHeader>
    <CardContent className="space-y-2">
      <Skeleton className="h-4 w-1/2" />
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-5 w-16" />
    </CardContent>
  </Card>
);

export const SchoolsList = () => {
  const { data, isLoading, isError, error } = useSchools();

  if (isError) {
    return (
      <div className="flex items-center justify-center h-40 text-destructive">
        <p>Ошибка: {error.message}</p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">Школы</h1>
        {data && <Badge variant="secondary">{data.length} школ</Badge>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {isLoading
          ? Array.from({ length: 10 }).map((_, i) => (
              <SchoolCardSkeleton key={i} />
            ))
          : data?.map((school) => (
              <Card
                key={school.id}
                className="border border-border hover:shadow-md transition-shadow duration-200"
              >
                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-medium leading-snug">
                    {school.name}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 shrink-0" />
                    <span>{school.region}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 shrink-0" />
                    <span>{school.district}</span>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <Hash className="w-4 h-4 shrink-0" />
                    <Badge variant="outline" className="text-xs">
                      ID: {school.id}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
      </div>
    </div>
  );
};
