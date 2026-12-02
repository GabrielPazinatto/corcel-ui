import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";
import { IconButton } from "../IconButton/IconButton";
import { cn } from "../../utils/cn";
import styles from "./Dialog.module.css";

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  closeLabel?: string;
  footer?: ReactNode;
  size?: "sm" | "md" | "lg";
  children: ReactNode;
}

export function Dialog({
  open,
  onClose,
  title,
  description,
  closeLabel = "Fechar",
  footer,
  size = "md",
  children,
}: DialogProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className={styles.overlay}
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn(styles.dialog, styles[`size_${size}`])}
      >
        <div className={styles.header}>
          <div>
            <h2 className={styles.title}>{title}</h2>
            {description && <p className={styles.description}>{description}</p>}
          </div>
          <IconButton
            icon={<X size={16} />}
            aria-label={closeLabel}
            variant="ghost"
            size="sm"
            onClick={onClose}
          />
        </div>
        <div className={styles.body}>{children}</div>
        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </div>
  );
}
