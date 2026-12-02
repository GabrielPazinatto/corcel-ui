import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";
import { IconButton } from "../IconButton/IconButton";
import { LayerBar } from "../Brand/LayerBar";
import { cn } from "../../utils/cn";
import styles from "./Drawer.module.css";

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  side?: "right" | "left";
  size?: "sm" | "md" | "lg";
  closeLabel?: string;
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function Drawer({
  open,
  onClose,
  title,
  description,
  side = "right",
  size = "md",
  closeLabel = "Fechar painel",
  footer,
  children,
  className,
}: DrawerProps) {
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
      className={cn(styles.overlay, styles[`overlay_${side}`])}
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn(styles.drawer, styles[`size_${size}`], className)}
      >
        <LayerBar size="sm" fullWidth />
        <header className={styles.header}>
          <div className={styles.headText}>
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
        </header>

        <div className={styles.body}>{children}</div>
        {footer && <footer className={styles.footer}>{footer}</footer>}
      </aside>
    </div>
  );
}
