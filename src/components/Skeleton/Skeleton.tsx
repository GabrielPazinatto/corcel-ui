import type { CSSProperties, HTMLAttributes } from "react";
import { cn } from "../../utils/cn";
import styles from "./Skeleton.module.css";

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "text" | "rect" | "circle";
  width?: number | string;
  height?: number | string;
  lines?: number;
}

export function Skeleton({
  variant = "text",
  width,
  height,
  lines = 1,
  style,
  className,
  ...rest
}: SkeletonProps) {
  if (variant === "text" && lines > 1) {
    return (
      <div
        aria-hidden="true"
        className={cn(styles.stack, className)}
        style={style}
        {...rest}
      >
        {Array.from({ length: lines }).map((_, idx) => (
          <span
            key={idx}
            className={cn(styles.skeleton, styles.var_text)}
            style={{ width: idx === lines - 1 ? "72%" : "100%" }}
          />
        ))}
      </div>
    );
  }

  const sizeStyle: CSSProperties = {
    width: typeof width === "number" ? `${width}px` : width,
    height: typeof height === "number" ? `${height}px` : height,
    ...style,
  };

  return (
    <div
      aria-hidden="true"
      className={cn(styles.skeleton, styles[`var_${variant}`], className)}
      style={sizeStyle}
      {...rest}
    />
  );
}
