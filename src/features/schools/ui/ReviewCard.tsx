import type { Review } from "../model/types";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import { ThumbsUp, ThumbsDown, Clock } from "lucide-react";

const STATUS_LABELS: Record<string, { label: string; variant: "default" | "secondary" | "outline" | "destructive" }> = {
  PENDING: { label: "На рассмотрении", variant: "secondary" },
  IDENTIFIED: { label: "Выявлено", variant: "outline" },
  PARTIALLY_FIXED: { label: "Частично исправлено", variant: "default" },
  FIXED: { label: "Исправлено", variant: "default" },
};

interface ReviewCardProps {
  review: Review;
  baseUrl: string;
}

export function ReviewCard({ review, baseUrl }: ReviewCardProps) {
  const statusInfo = STATUS_LABELS[review.status] ?? STATUS_LABELS.PENDING;

  const formattedDate = new Date(review.createdAt).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <Card className="border border-border">
      <CardContent className="space-y-3 pt-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            {review.satisfied ? (
              <ThumbsUp className="w-4 h-4 text-green-600" />
            ) : (
              <ThumbsDown className="w-4 h-4 text-red-500" />
            )}
            <span className="text-sm font-medium">
              {review.satisfied ? "Выполнено" : "Не выполнено"}
            </span>
          </div>
          <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
        </div>

        <p className="text-sm text-foreground leading-relaxed">
          {review.comment}
        </p>

        {review.photos.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {review.photos.map((photo, i) => (
              <a
                key={i}
                href={`${baseUrl}${photo}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={`${baseUrl}${photo}`}
                  alt={`Фото ${i + 1}`}
                  className="w-24 h-24 object-cover rounded-lg border hover:opacity-80 transition-opacity"
                />
              </a>
            ))}
          </div>
        )}

        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Clock className="w-3 h-3" />
          <span>{formattedDate}</span>
        </div>
      </CardContent>
    </Card>
  );
}
