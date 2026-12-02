import type { HTMLAttributes, ReactNode } from "react";
import { AlertCircle, CheckCircle2, Info, AlertTriangle } from "lucide-react";
import { cn } from "../../utils/cn";
import styles from "./Feedback.module.css";

export type BannerVariant = "info" | "success" | "warning" | "danger";

export interface BannerProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  variant?: BannerVariant;
  title?: ReactNode;
  actions?: ReactNode;
  icon?: ReactNode;
}

const DEFAULT_ICONS: Record<BannerVariant, ReactNode> = {
  info: <Info size={18} />,
  success: <CheckCircle2 size={18} />,
  warning: <AlertTriangle size={18} />,
  danger: <AlertCircle size={18} />,
};

export function Banner({
  variant = "info",
  title,
  actions,
  icon,
  className,
  children,
  ...rest
}: BannerProps) {
  return (
    <div
      role={variant === "danger" || variant === "warning" ? "alert" : "status"}
      className={cn(styles.banner, styles[`banner_${variant}`], className)}
      {...rest}
    >
      <span className={styles.bannerIcon} aria-hidden="true">
        {icon ?? DEFAULT_ICONS[variant]}
      </span>
      <div className={styles.bannerBody}>
        {title && <div className={styles.bannerTitle}>{title}</div>}
        <div className={styles.bannerContent}>{children}</div>
      </div>
      {actions && <div className={styles.bannerActions}>{actions}</div>}
    </div>
  );
}

export interface ProgressInlineProps extends HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  tone?: "contexto" | "corpus" | "lingua";
}

export function ProgressInline({
  value,
  max = 100,
  label,
  showValue = true,
  tone = "contexto",
  className,
  ...rest
}: ProgressInlineProps) {
  const safeMax = max > 0 ? max : 100;
  const pct = Math.max(0, Math.min(100, Math.round((value / safeMax) * 100)));

  return (
    <div className={cn(styles.progressWrap, className)} {...rest}>
      {label && <span className={styles.progressLabel}>{label}</span>}
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-label={label ?? "Progresso"}
        className={styles.progressTrack}
      >
        <div
          className={cn(styles.progressFill, styles[`fill_${tone}`])}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showValue && <span className={styles.progressValue}>{pct}%</span>}
    </div>
  );
}
