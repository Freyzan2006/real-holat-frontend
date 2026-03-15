import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useSchools } from "../hooks/useSchools";
import { useSchoolsFilter } from "../hooks/useSchoolsFilter";
import { SchoolsFilter } from "./SchoolsFilter";
import {
  Card,
  CardContent,
  CardFooter,
} from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Skeleton } from "@/shared/components/ui/skeleton";
import {
  MapPin,
  Building2,
  Users,
  ChevronLeft,
  ChevronRight,
  Eye,
  SearchX,
} from "lucide-react";

const ITEMS_PER_PAGE = 6;

function SchoolCardSkeleton() {
  return (
    <Card size="sm" className="border border-border">
      <CardContent className="space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
        <Skeleton className="h-3 w-2/3" />
      </CardContent>
      <CardFooter>
        <Skeleton className="h-7 w-full" />
      </CardFooter>
    </Card>
  );
}

export function SchoolsList() {
  const [page, setPage] = useState(0);
  const filter = useSchoolsFilter();

  const prevQueryParams = useRef(filter.queryParams);
  useEffect(() => {
    if (prevQueryParams.current !== filter.queryParams) {
      prevQueryParams.current = filter.queryParams;
      setPage(0);
    }
  }, [filter.queryParams]);

  const { data, isLoading, isError, error } = useSchools({
    limit: ITEMS_PER_PAGE,
    offset: page * ITEMS_PER_PAGE,
    ...filter.queryParams,
  });

  const schools = data?.data ?? [];
  const total = data?.meta?.pagination?.total ?? 0;
  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);

  return (
    <section className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold tracking-tight">Школы</h2>
        {total > 0 && (
          <Badge variant="secondary">{total} школ</Badge>
        )}
      </div>

      <SchoolsFilter
        values={filter.values}
        activeCount={filter.activeCount}
        onChangeField={filter.updateField}
        onClearField={filter.clearField}
        onClearAll={filter.clearAll}
      />

      {isError ? (
        <div className="flex items-center justify-center h-40 text-destructive">
          <p>Ошибка: {error.message}</p>
        </div>
      ) : isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {Array.from({ length: ITEMS_PER_PAGE }).map((_, i) => (
            <SchoolCardSkeleton key={i} />
          ))}
        </div>
      ) : schools.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
          <SearchX className="w-10 h-10 mb-3 opacity-40" />
          <p className="text-sm font-medium">Школы не найдены</p>
          <p className="text-xs mt-1">
            Попробуйте изменить параметры фильтрации
          </p>
          {filter.activeCount > 0 && (
            <Button
              variant="outline"
              size="xs"
              className="mt-3"
              onClick={filter.clearAll}
            >
              Сбросить фильтры
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {schools.map((school) => (
            <Card
              key={school.id}
              size="sm"
              className="border border-border hover:shadow-md transition-shadow duration-200 flex flex-col"
            >
              <CardContent className="space-y-1.5 text-sm text-muted-foreground flex-1">
                <p className="text-sm font-medium text-foreground leading-snug line-clamp-2">
                  {school.name}
                </p>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span className="text-xs truncate">{school.region}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 shrink-0" />
                  <span className="text-xs truncate">{school.district}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 shrink-0" />
                  <span className="text-xs">
                    {school.totalStudents}/{school.capacity}
                  </span>
                </div>
              </CardContent>

              <CardFooter className="pt-0">
                <Button
                  variant="outline"
                  size="xs"
                  className="w-full"
                  nativeButton={false}
                  render={<Link to={`/schools/${school.id}`} />}
                >
                  <Eye className="w-3.5 h-3.5" />
                  Подробнее
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-2">
          <Button
            variant="outline"
            size="xs"
            disabled={page === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            Назад
          </Button>

          <span className="text-xs text-muted-foreground px-2">
            {page + 1} / {totalPages}
          </span>

          <Button
            variant="outline"
            size="xs"
            disabled={page >= totalPages - 1}
            onClick={() => setPage((p) => p + 1)}
          >
            Далее
            <ChevronRight className="w-3.5 h-3.5" />
          </Button>
        </div>
      )}
    </section>
  );
}
