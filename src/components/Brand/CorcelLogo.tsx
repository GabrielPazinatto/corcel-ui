import type { HTMLAttributes } from "react";
import { cn } from "../../utils/cn";
import styles from "./Brand.module.css";

export type CorcelLogoVariant = "monogram" | "horizontal" | "full";
export type CorcelLogoTone = "default" | "inverse";

export interface CorcelLogoProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CorcelLogoVariant;
  tone?: CorcelLogoTone;
  size?: "sm" | "md" | "lg";
  wordmark?: string;
  descriptor?: string;
}

const ICON_SIZES = {
  sm: 24,
  md: 32,
  lg: 44,
} as const;

export function CorcelLogo({
  variant = "horizontal",
  tone = "default",
  size = "md",
  wordmark = "corcel",
  descriptor = "CORPUS CELPE-BRAS",
  className,
  ...rest
}: CorcelLogoProps) {
  const px = ICON_SIZES[size];
  const outerStroke = tone === "inverse" ? "#F4F0E8" : "#152C4B";

  return (
    <div
      className={cn(styles.logo, styles[`size_${size}`], tone === "inverse" && styles.inverse, className)}
      {...rest}
    >
      <svg
        width={px}
        height={px}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className={styles.monogram}
      >
        {/* Outer layer: Língua */}
        <path
          d="M39 7H17L7 17V31L17 41H39"
          stroke={outerStroke}
          strokeWidth="4.5"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Middle layer: Contexto */}
        <path
          d="M39 14.5H20L14.5 20V28L20 33.5H39"
          stroke="#3C7774"
          strokeWidth="4.2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Inner core: Corpus */}
        <path
          d="M39 21.5H23.5L21 24L23.5 26.5H39"
          stroke="#B85A38"
          strokeWidth="4"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>

      {variant !== "monogram" && (
        <div className={styles.textGroup}>
          <span className={styles.wordmark}>{wordmark}</span>
          {variant === "full" && descriptor && (
            <span className={styles.descriptor}>{descriptor}</span>
          )}
        </div>
      )}
    </div>
  );
}
