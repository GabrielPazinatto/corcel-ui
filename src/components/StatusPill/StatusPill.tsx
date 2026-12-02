import type { HTMLAttributes } from "react";
import { cn } from "../../utils/cn";
import styles from "./StatusPill.module.css";

export type StatusPillTone =
  | "neutral"
  | "online"
  | "validated"
  | "validating"
  | "pending"
  | "error";

export interface StatusPillProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: StatusPillTone;
  label: string;
  pulse?: boolean;
}

export function StatusPill({
  tone = "neutral",
  label,
  pulse = false,
  className,
  ...rest
}: StatusPillProps) {
  return (
    <span className={cn(styles.pill, styles[`tone_${tone}`], className)} {...rest}>
      <span
        aria-hidden="true"
        className={cn(styles.dot, pulse && styles.pulse)}
      />
      <span>{label}</span>
    </span>
  );
}
