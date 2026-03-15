import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/app/providers/AuthProvider";
import { useCreateReview } from "../hooks/useCreateReview";
import { Button } from "@/shared/components/ui/button";
import { Textarea } from "@/shared/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { ImagePlus, X, ThumbsUp, ThumbsDown, Loader2, LogIn } from "lucide-react";

interface ReviewFormProps {
  schoolId: number;
}

export function ReviewForm({ schoolId }: ReviewFormProps) {
  const { isAuthenticated } = useAuth();
  const [comment, setComment] = useState("");
  const [satisfied, setSatisfied] = useState<boolean | null>(null);
  const [photos, setPhotos] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { mutate, isPending } = useCreateReview(schoolId);

  function handlePhotoAdd(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;

    setPhotos((prev) => [...prev, ...files]);

    for (const file of files) {
      const url = URL.createObjectURL(file);
      setPreviews((prev) => [...prev, url]);
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function removePhoto(index: number) {
    URL.revokeObjectURL(previews[index]);
    setPhotos((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!comment.trim() || satisfied === null) return;

    mutate(
      { comment: comment.trim(), satisfied, photos },
      {
        onSuccess: () => {
          setComment("");
          setSatisfied(null);
          previews.forEach((url) => URL.revokeObjectURL(url));
          setPhotos([]);
          setPreviews([]);
          toast.success("Отзыв успешно отправлен!");
        },
        onError: (err) => {
          toast.error("Не удалось отправить отзыв", {
            description: err instanceof Error ? err.message : "Попробуйте позже",
          });
        },
      },
    );
  }

  if (!isAuthenticated) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-3 py-8">
          <LogIn className="w-8 h-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground text-center">
            Чтобы оставить отзыв, необходимо авторизоваться
          </p>
          <Button
            variant="default"
            size="sm"
            nativeButton={false}
            render={<Link to="/auth" />}
          >
            Войти
          </Button>
        </CardContent>
      </Card>
    );
  }

  const isValid = comment.trim().length > 0 && satisfied !== null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Оставить отзыв</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Обещание выполнено?
            </label>
            <div className="flex gap-3">
              <Button
                type="button"
                variant={satisfied === true ? "default" : "outline"}
                size="sm"
                onClick={() => setSatisfied(true)}
              >
                <ThumbsUp className="w-4 h-4" />
                Да, выполнено
              </Button>
              <Button
                type="button"
                variant={satisfied === false ? "destructive" : "outline"}
                size="sm"
                onClick={() => setSatisfied(false)}
              >
                <ThumbsDown className="w-4 h-4" />
                Нет, не выполнено
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="review-comment" className="text-sm font-medium">
              Комментарий
            </label>
            <Textarea
              id="review-comment"
              placeholder="Опишите текущее состояние..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Фото</label>
            <div className="flex flex-wrap gap-3">
              {previews.map((src, i) => (
                <div key={i} className="relative group">
                  <img
                    src={src}
                    alt={`Preview ${i + 1}`}
                    className="w-20 h-20 object-cover rounded-lg border"
                  />
                  <button
                    type="button"
                    onClick={() => removePhoto(i)}
                    className="absolute -top-2 -right-2 bg-destructive text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-20 h-20 flex flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-muted-foreground/30 text-muted-foreground hover:border-muted-foreground/50 hover:text-muted-foreground/70 transition-colors"
              >
                <ImagePlus className="w-5 h-5" />
                <span className="text-[10px]">Добавить</span>
              </button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handlePhotoAdd}
              className="hidden"
            />
          </div>

          <Button type="submit" disabled={!isValid || isPending} className="w-full">
            {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
            Отправить отзыв
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
