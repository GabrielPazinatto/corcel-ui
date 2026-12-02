import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "../../utils/cn";
import styles from "./Breadcrumb.module.css";

export interface BreadcrumbItem {
  label: ReactNode;
  href?: string;
  onClick?: () => void;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  "aria-label"?: string;
  className?: string;
}

export function Breadcrumb({
  items,
  "aria-label": ariaLabel = "Navegação estrutural",
  className,
}: BreadcrumbProps) {
  return (
    <nav aria-label={ariaLabel} className={cn(styles.nav, className)}>
      <ol className={styles.list}>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={idx} className={styles.item}>
              {isLast ? (
                <span aria-current="page" className={styles.current}>
                  {item.label}
                </span>
              ) : item.href ? (
                <a href={item.href} className={styles.link}>
                  {item.label}
                </a>
              ) : item.onClick ? (
                <button type="button" onClick={item.onClick} className={styles.linkBtn}>
                  {item.label}
                </button>
              ) : (
                <span className={styles.muted}>{item.label}</span>
              )}
              {!isLast && (
                <ChevronRight size={14} aria-hidden="true" className={styles.sep} />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
