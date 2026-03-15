import { ImageOff } from "lucide-react";

interface SchoolPreviewImageProps {
  src?: string | null;
  alt: string;
}

export function SchoolPreviewImage({ src, alt }: SchoolPreviewImageProps) {
  if (!src) {
    return (
      <div className="w-full h-48 sm:h-56 rounded-xl bg-muted flex flex-col items-center justify-center gap-2 border border-border">
        <ImageOff className="w-10 h-10 text-muted-foreground/40" />
        <span className="text-xs text-muted-foreground/60">Фото школы</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className="w-full h-48 sm:h-56 rounded-xl object-cover border border-border"
    />
  );
}
