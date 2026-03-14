import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "../../lib/utils";
import { X, Eye, EyeOff } from "lucide-react";

// --- Базовые пропсы ---

interface BaseInputProps extends Omit<
  React.ComponentProps<"input">,
  "type" | "prefix"
> {
  onClear?: () => void;
  prefix?: React.ReactNode; // ← добавить
}

interface DefaultInputProps extends BaseInputProps {
  variant?: "default";
  type?: Exclude<React.HTMLInputTypeAttribute, "password">;
}

interface PasswordInputProps extends BaseInputProps {
  variant: "password";
  type?: never;
}

type InputProps = DefaultInputProps | PasswordInputProps;

const iconButtonStyles =
  "flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors";

function Input(props: InputProps) {
  const {
    variant = "default",
    value,
    onClear,
    className,
    type,
    prefix,
    ...rest
  } = props;
  const [showPassword, setShowPassword] = React.useState(false);

  const hasValue = value !== undefined && value !== "";

  const buttonCount =
    variant === "password" ? (hasValue ? 2 : 1) : hasValue && onClear ? 1 : 0;

  const paddingRight =
    buttonCount === 2 ? "pr-14" : buttonCount === 1 ? "pr-8" : "";

  const resolvedType =
    variant === "password" ? (showPassword ? "text" : "password") : type;

  return (
    // Внешний контейнер теперь выглядит как само поле
    <div
      className={cn(
        "flex items-center h-9 w-full rounded-md border border-input bg-transparent text-base shadow-xs transition-[color,box-shadow]",
        "focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50",
        "aria-invalid:border-destructive",
        className,
      )}
    >
      {/* Префикс */}
      {prefix && (
        <>
          <span className="pl-2.5 shrink-0 text-sm select-none pointer-events-none">
            {prefix}
          </span>
          <span className="mx-2 w-px h-4 shrink-0 bg-border" />
        </>
      )}

      {/* Сам инпут — без бордера, без фона, занимает всё оставшееся место */}
      <div className="relative flex items-center flex-1 min-w-0">
        <InputPrimitive
          data-slot="input"
          type={resolvedType}
          value={value}
          className={cn(
            "h-full w-full min-w-0 bg-transparent py-1 text-base outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
            !prefix ? "px-2.5" : "pr-2.5", // если нет префикса — стандартный padding с обоих сторон
            paddingRight,
          )}
          {...rest}
        />

        {buttonCount > 0 && (
          <div className="absolute right-2 flex items-center gap-1">
            {hasValue && onClear && (
              <button
                type="button"
                onClick={onClear}
                className={iconButtonStyles}
                aria-label="Очистить поле"
              >
                <X size={14} />
              </button>
            )}

            {variant === "password" && (
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className={iconButtonStyles}
                aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
              >
                {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export { Input };
export type { InputProps };
