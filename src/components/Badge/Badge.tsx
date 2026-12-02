import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";
import styles from "./Badge.module.css";

export type BadgeVariant =
  | "neutral"
  | "lingua"
  | "contexto"
  | "corpus"
  | "info"
  | "success"
  | "warning"
  | "danger";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: "sm" | "md";
  icon?: ReactNode;
}

export function Badge({
  variant = "neutral",
  size = "md",
  icon,
  className,
  children,
  ...rest
}: BadgeProps) {
  return (
    <span
      className={cn(styles.badge, styles[`variant_${variant}`], styles[`size_${size}`], className)}
      {...rest}
    >
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </span>
  );
}

export interface KbdProps extends HTMLAttributes<HTMLElement> {}

export function Kbd({ className, children, ...rest }: KbdProps) {
  return (
    <kbd className={cn(styles.kbd, className)} {...rest}>
      {children}
    </kbd>
  );
}

export interface ShortcutItem {
  keys: string[];
  label: string;
}

export interface ShortcutBarProps extends HTMLAttributes<HTMLDivElement> {
  items: ShortcutItem[];
  status?: ReactNode;
}

export function ShortcutBar({ items, status, className, ...rest }: ShortcutBarProps) {
  return (
    <div className={cn(styles.shortcutBar, className)} {...rest}>
      <div className={styles.shortcutList}>
        {items.map((item) => (
          <span key={item.label} className={styles.shortcutItem}>
            <span className={styles.keyGroup}>
              {item.keys.map((k) => (
                <Kbd key={k}>{k}</Kbd>
              ))}
            </span>
            <span>{item.label}</span>
          </span>
        ))}
      </div>
      {status && <div className={styles.shortcutStatus}>{status}</div>}
    </div>
  );
}
