import { useRef } from "react";
import { Calendar } from "lucide-react";
import { Input } from "./Input";
import type { DatePickerProps } from "@/shared/types/form.types";
import { toDDMMYYYY, toYYYYMMDD } from "@/shared/utils/formatDate";

function formatTypedDate(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}-${digits.slice(2)}`;
  return `${digits.slice(0, 2)}-${digits.slice(2, 4)}-${digits.slice(4)}`;
}

function toLocalISO(date: Date): string {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function resolveBoundDate(
  bound: string | Date | undefined,
  fallbackYear?: number,
  isEnd?: boolean,
): string | undefined {
  if (bound instanceof Date) {
    return toLocalISO(bound);
  }
  if (typeof bound === "string" && bound.trim()) {
    return toYYYYMMDD(bound) ?? undefined;
  }
  if (fallbackYear !== undefined) {
    return isEnd ? `${fallbackYear}-12-31` : `${fallbackYear}-01-01`;
  }
  return undefined;
}

export function DatePickerInput({
  label,
  value,
  onChange,
  placeholder = "DD-MM-YYYY",
  required,
  error,
  minYear,
  maxYear,
  disabled,
  minDate,
  maxDate,
  helperText,
  isDisplayCurrentDate,
  name,
  id,
  className,
  color: _color,
  ...rest
}: DatePickerProps) {
  void _color;
  const nativeInputRef = useRef<HTMLInputElement>(null);

  const todayDDMMYYYY = (() => {
    const now = new Date();
    const dd = String(now.getDate()).padStart(2, "0");
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const yyyy = now.getFullYear();
    return `${dd}-${mm}-${yyyy}`;
  })();

  const displayValue =
    value !== undefined && value !== null
      ? toDDMMYYYY(value)
      : isDisplayCurrentDate
        ? todayDDMMYYYY
        : "";

  const nativeValue = toYYYYMMDD(displayValue);
  const isoValue =
    nativeValue && /^\d{4}-\d{2}-\d{2}$/.test(nativeValue) ? nativeValue : "";

  const minBound = resolveBoundDate(minDate, minYear, false);
  const maxBound = resolveBoundDate(maxDate, maxYear, true);

  const openNativePicker = () => {
    if (disabled || !nativeInputRef.current) return;
    const input = nativeInputRef.current;
    if (typeof input.showPicker === "function") {
      try {
        input.showPicker();
        return;
      } catch {
        // Fallback for browsers that disallow showPicker in certain contexts
      }
    }
    input.focus();
    input.click();
  };

  return (
    <div className="relative w-full">
      <Input
        {...rest}
        id={id}
        name={name}
        type="text"
        inputMode="numeric"
        label={label}
        required={required}
        disabled={disabled}
        error={error}
        helperText={helperText}
        placeholder={placeholder}
        maxLength={10}
        className={className}
        value={displayValue}
        onChange={(e) => {
          const formatted = formatTypedDate(e.target.value);
          onChange(formatted || null);
        }}
        rightIcon={
          <button
            type="button"
            tabIndex={-1}
            disabled={disabled}
            onClick={openNativePicker}
            aria-label={`Open ${label || "date"} picker`}
            className="flex items-center justify-center text-slate-500 hover:text-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Calendar className="h-4 w-4" />
          </button>
        }
      />

      <input
        ref={nativeInputRef}
        type="date"
        tabIndex={-1}
        aria-hidden="true"
        disabled={disabled}
        min={minBound}
        max={maxBound}
        value={isoValue}
        onChange={(e) => {
          const val = e.target.value;
          onChange(val ? toDDMMYYYY(val) : null);
        }}
        className="pointer-events-none absolute bottom-0 left-1/2 -ml-[125px] h-0 w-0 opacity-0"
      />
    </div>
  );
}
