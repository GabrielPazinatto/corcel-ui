import type { HTMLAttributes, ReactNode } from "react";
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from "lucide-react";
import { IconButton } from "../IconButton/IconButton";
import { cn } from "../../utils/cn";
import styles from "./Notifications.module.css";

export type NotificationVariant = "info" | "success" | "warning" | "danger";

export interface ToastProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  variant?: NotificationVariant;
  title?: ReactNode;
  message: ReactNode;
  onDismiss?: () => void;
  dismissLabel?: string;
  action?: ReactNode;
}

const ICONS: Record<NotificationVariant, ReactNode> = {
  info: <Info size={16} />,
  success: <CheckCircle2 size={16} />,
  warning: <AlertTriangle size={16} />,
  danger: <AlertCircle size={16} />,
};

export function Toast({
  variant = "info",
  title,
  message,
  onDismiss,
  dismissLabel = "Fechar notificação",
  action,
  className,
  ...rest
}: ToastProps) {
  return (
    <div
      role={variant === "danger" || variant === "warning" ? "alert" : "status"}
      className={cn(styles.toast, styles[`variant_${variant}`], className)}
      {...rest}
    >
      <span className={styles.icon} aria-hidden="true">
        {ICONS[variant]}
      </span>
      <div className={styles.body}>
        {title && <div className={styles.title}>{title}</div>}
        <div className={styles.message}>{message}</div>
      </div>
      {action && <div className={styles.action}>{action}</div>}
      {onDismiss && (
        <IconButton
          icon={<X size={14} />}
          aria-label={dismissLabel}
          variant="ghost"
          size="sm"
          onClick={onDismiss}
        />
      )}
    </div>
  );
}

export type ToastPosition = "top-right" | "bottom-right" | "bottom-center";

export interface ToastContainerProps extends HTMLAttributes<HTMLDivElement> {
  position?: ToastPosition;
  children: ReactNode;
}

export function ToastContainer({
  position = "bottom-right",
  className,
  children,
  ...rest
}: ToastContainerProps) {
  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className={cn(styles.container, styles[`pos_${position}`], className)}
      {...rest}
    >
      {children}
    </div>
  );
}

export interface SnackbarProps extends HTMLAttributes<HTMLDivElement> {
  message: ReactNode;
  action?: ReactNode;
  onDismiss?: () => void;
  dismissLabel?: string;
}

export function Snackbar({
  message,
  action,
  onDismiss,
  dismissLabel = "Fechar",
  className,
  ...rest
}: SnackbarProps) {
  return (
    <div role="status" className={cn(styles.snackbar, className)} {...rest}>
      <span className={styles.snackbarMessage}>{message}</span>
      <div className={styles.snackbarActions}>
        {action}
        {onDismiss && (
          <IconButton
            icon={<X size={14} />}
            aria-label={dismissLabel}
            variant="rail"
            size="sm"
            onClick={onDismiss}
          />
        )}
      </div>
    </div>
  );
}
