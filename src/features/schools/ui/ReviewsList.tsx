import { useState } from "react";
import { useSchoolReviews } from "../hooks/useSchoolReviews";
import { ReviewCard } from "./ReviewCard";
import { Button } from "@/shared/components/ui/button";
import { Badge } from "@/shared/components/ui/badge";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { REVIEW_STATUSES, type ReviewStatus } from "../model/types";
import { ChevronLeft, ChevronRight, MessageSquare } from "lucide-react";

const ITEMS_PER_PAGE = 10;

const STATUS_FILTER_LABELS: Record<string, string> = {
  PENDING: "На рассмотрении",
  IDENTIFIED: "Выявлено",
  PARTIALLY_FIXED: "Частично исправлено",
  FIXED: "Исправлено",
};

interface ReviewsListProps {
  schoolId: number;
}

export function ReviewsList({ schoolId }: ReviewsListProps) {
  const [page, setPage] = useState(0);
  const [statusFilter, setStatusFilter] = useState<ReviewStatus | undefined>();

  const { data, isLoading, isError } = useSchoolReviews(schoolId, {
    limit: ITEMS_PER_PAGE,
    offset: page * ITEMS_PER_PAGE,
    status: statusFilter,
  });

  const reviews = data?.data ?? [];
  const total = data?.meta?.pagination?.total ?? 0;
  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);

  const baseUrl = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5" />
          <h3 className="text-lg font-semibold">Отзывы</h3>
          {total > 0 && <Badge variant="secondary">{total}</Badge>}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          variant={!statusFilter ? "default" : "outline"}
          size="xs"
          onClick={() => {
            setStatusFilter(undefined);
            setPage(0);
          }}
        >
          Все
        </Button>
        {REVIEW_STATUSES.map((status) => (
          <Button
            key={status}
            variant={statusFilter === status ? "default" : "outline"}
            size="xs"
            onClick={() => {
              setStatusFilter(status);
              setPage(0);
            }}
          >
            {STATUS_FILTER_LABELS[status]}
          </Button>
        ))}
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-32 w-full rounded-xl" />
          ))}
        </div>
      ) : isError ? (
        <p className="text-sm text-destructive">
          Ошибка при загрузке отзывов
        </p>
      ) : reviews.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
          <MessageSquare className="w-10 h-10 mb-2 opacity-40" />
          <p className="text-sm">Отзывов пока нет</p>
          <p className="text-xs">Будьте первым, кто оставит отзыв!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} baseUrl={baseUrl} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            disabled={page === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
          >
            <ChevronLeft className="w-4 h-4" />
            Назад
          </Button>
          <span className="text-sm text-muted-foreground px-3">
            {page + 1} / {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={page >= totalPages - 1}
            onClick={() => setPage((p) => p + 1)}
          >
            Далее
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
