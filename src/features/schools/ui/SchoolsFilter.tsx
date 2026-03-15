import type { SchoolsFilterValues } from "../model/types";
import { Input } from "@/shared/components/ui/input";
import { Button } from "@/shared/components/ui/button";
import { Badge } from "@/shared/components/ui/badge";
import { MapPin, FileDigit, X, SlidersHorizontal } from "lucide-react";

interface SchoolsFilterProps {
  values: SchoolsFilterValues;
  activeCount: number;
  onChangeField: <K extends keyof SchoolsFilterValues>(
    field: K,
    value: SchoolsFilterValues[K],
  ) => void;
  onClearField: (field: keyof SchoolsFilterValues) => void;
  onClearAll: () => void;
}

export function SchoolsFilter({
  values,
  activeCount,
  onChangeField,
  onClearField,
  onClearAll,
}: SchoolsFilterProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
        <span className="text-sm font-medium">Фильтры</span>
        {activeCount > 0 && (
          <Badge variant="default" className="tabular-nums">
            {activeCount}
          </Badge>
        )}
        {activeCount > 0 && (
          <Button
            variant="ghost"
            size="xs"
            onClick={onClearAll}
            className="ml-auto text-muted-foreground"
          >
            <X className="w-3 h-3" />
            Сбросить
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <Input
          placeholder="Регион..."
          prefix={<MapPin className="w-4 h-4 text-muted-foreground" />}
          value={values.region}
          onChange={(e) => onChangeField("region", e.target.value)}
          onClear={values.region ? () => onClearField("region") : undefined}
        />

        <Input
          placeholder="ИНН..."
          prefix={<FileDigit className="w-4 h-4 text-muted-foreground" />}
          value={values.inn}
          onChange={(e) => onChangeField("inn", e.target.value)}
          onClear={values.inn ? () => onClearField("inn") : undefined}
        />
      </div>

      {activeCount > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {values.region.trim() && (
            <FilterChip
              label={`Регион: ${values.region.trim()}`}
              onRemove={() => onClearField("region")}
            />
          )}
          {values.inn.trim() && (
            <FilterChip
              label={`ИНН: ${values.inn.trim()}`}
              onRemove={() => onClearField("inn")}
            />
          )}
        </div>
      )}
    </div>
  );
}

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 text-primary px-2.5 py-0.5 text-xs font-medium">
      {label}
      <button
        type="button"
        onClick={onRemove}
        className="ml-0.5 rounded-full p-0.5 hover:bg-primary/20 transition-colors"
        aria-label={`Убрать фильтр: ${label}`}
      >
        <X className="w-3 h-3" />
      </button>
    </span>
  );
}
