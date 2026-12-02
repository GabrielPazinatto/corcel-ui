import type { ReactNode } from "react";
import { CorcelLogo } from "../Brand/CorcelLogo";
import { LayerBar } from "../Brand/LayerBar";
import { cn } from "../../utils/cn";
import styles from "./AuthLayout.module.css";

export interface AuthLayoutProps {
  title: string;
  subtitle?: string;
  wordmark?: string;
  descriptor?: string;
  topRightSlot?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function AuthLayout({
  title,
  subtitle,
  wordmark = "corcel",
  descriptor = "CORPUS CELPE-BRAS",
  topRightSlot,
  footer,
  children,
  className,
}: AuthLayoutProps) {
  return (
    <div className={cn(styles.page, className)}>
      {topRightSlot && <div className={styles.topRight}>{topRightSlot}</div>}

      <div className={styles.container}>
        <div className={styles.brandHeader}>
          <CorcelLogo
            variant="full"
            size="md"
            wordmark={wordmark}
            descriptor={descriptor}
          />
        </div>

        <div className={styles.card}>
          <LayerBar size="md" fullWidth className={styles.layerBar} />
          <div className={styles.cardHead}>
            <h1 className={styles.title}>{title}</h1>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>
          <div className={styles.cardBody}>{children}</div>
        </div>

        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </div>
  );
}
