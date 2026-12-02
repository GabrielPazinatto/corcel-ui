import type { HTMLAttributes } from "react";
import { cn } from "../../utils/cn";
import styles from "./Brand.module.css";

export interface LayerBarProps extends HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md";
  fullWidth?: boolean;
}

export function LayerBar({
  size = "md",
  fullWidth = false,
  className,
  ...rest
}: LayerBarProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        styles.layerBar,
        styles[`bar_${size}`],
        fullWidth && styles.barFull,
        className,
      )}
      {...rest}
    >
      <span className={styles.layerLingua} />
      <span className={styles.layerContexto} />
      <span className={styles.layerCorpus} />
    </div>
  );
}
