import type { ReactNode } from "react";
import { cn } from "../../utils/cn";
import styles from "./SegmentedControl.module.css";

export interface SegmentedOption<TValue extends string = string> {
  value: TValue;
  label: ReactNode;
  icon?: ReactNode;
  badge?: string | number;
  disabled?: boolean;
}

export interface SegmentedControlProps<TValue extends string = string> {
  options: SegmentedOption<TValue>[];
  value: TValue;
  onChange: (value: TValue) => void;
  "aria-label": string;
  size?: "sm" | "md";
  fullWidth?: boolean;
  className?: string;
}

export function SegmentedControl<TValue extends string = string>({
  options,
  value,
  onChange,
  "aria-label": ariaLabel,
  size = "md",
  fullWidth = false,
  className,
}: SegmentedControlProps<TValue>) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn(
        styles.group,
        styles[`size_${size}`],
        fullWidth && styles.fullWidth,
        className,
      )}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            disabled={opt.disabled}
            onClick={() => onChange(opt.value)}
            className={cn(styles.option, active && styles.optionActive)}
          >
            {opt.icon && (
              <span className={styles.icon} aria-hidden="true">
                {opt.icon}
              </span>
            )}
            <span>{opt.label}</span>
            {opt.badge !== undefined && <span className={styles.badge}>{opt.badge}</span>}
          </button>
        );
      })}
    </div>
  );
}
