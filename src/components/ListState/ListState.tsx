import type { HTMLAttributes, ReactNode } from "react";
import { AlertCircle, Inbox } from "lucide-react";
import { cn } from "../../utils/cn";
import styles from "./ListState.module.css";

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  size?: "sm" | "md" | "lg";
  label?: string;
}

export function Spinner({
  size = "md",
  label = "Carregando",
  className,
  ...rest
}: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={cn(styles.spinner, styles[`spin_${size}`], className)}
      {...rest}
    />
  );
}

export type ListStateVariant = "loading" | "empty" | "error";

export interface ListStateProps extends HTMLAttributes<HTMLDivElement> {
  variant: ListStateVariant;
  title?: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
}

export function ListState({
  variant,
  title,
  description,
  icon,
  action,
  className,
  ...rest
}: ListStateProps) {
  const defaultIcon =
    variant === "loading" ? (
      <Spinner size="lg" label={title ?? "Carregando"} />
    ) : variant === "error" ? (
      <AlertCircle size={26} />
    ) : (
      <Inbox size={26} />
    );

  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={cn(styles.listState, styles[`variant_${variant}`], className)}
      {...rest}
    >
      <div className={styles.iconWrap} aria-hidden={variant !== "loading"}>
        {icon ?? defaultIcon}
      </div>
      {title && <h3 className={styles.title}>{title}</h3>}
      {description && <p className={styles.description}>{description}</p>}
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
