import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";
import styles from "./Structure.module.css";

export type ContainerSize = "sm" | "md" | "lg" | "xl" | "full";

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
  centered?: boolean;
}

export function Container({
  size = "lg",
  centered = true,
  className,
  children,
  ...rest
}: ContainerProps) {
  return (
    <div
      className={cn(
        styles.container,
        styles[`size_${size}`],
        centered && styles.centered,
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

export interface GridProps extends HTMLAttributes<HTMLDivElement> {
  columns?: number | string;
  gap?: number | string;
  align?: CSSProperties["alignItems"];
}

export function Grid({
  columns = 2,
  gap = 16,
  align,
  style,
  className,
  children,
  ...rest
}: GridProps) {
  const gridTemplateColumns =
    typeof columns === "number" ? `repeat(${columns}, minmax(0, 1fr))` : columns;

  return (
    <div
      className={cn(styles.grid, className)}
      style={{
        gridTemplateColumns,
        gap: typeof gap === "number" ? `${gap}px` : gap,
        alignItems: align,
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}

export interface GridItemProps extends HTMLAttributes<HTMLDivElement> {
  span?: number | "full";
}

export function GridItem({ span, style, className, children, ...rest }: GridItemProps) {
  const gridColumn =
    span === "full" ? "1 / -1" : typeof span === "number" ? `span ${span} / span ${span}` : undefined;

  return (
    <div className={cn(styles.gridItem, className)} style={{ gridColumn, ...style }} {...rest}>
      {children}
    </div>
  );
}

export type SplitRatio = "50-50" | "60-40" | "65-35" | "70-30";

export interface SplitPaneProps extends HTMLAttributes<HTMLDivElement> {
  left: ReactNode;
  right: ReactNode;
  ratio?: SplitRatio;
  gap?: number;
}

export function SplitPane({
  left,
  right,
  ratio = "60-40",
  gap = 20,
  style,
  className,
  ...rest
}: SplitPaneProps) {
  return (
    <div
      className={cn(styles.splitPane, styles[`ratio_${ratio}`], className)}
      style={{ gap: `${gap}px`, ...style }}
      {...rest}
    >
      <div className={styles.pane}>{left}</div>
      <div className={styles.pane}>{right}</div>
    </div>
  );
}

export interface DividerProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  label?: ReactNode;
}

export function Divider({
  orientation = "horizontal",
  label,
  className,
  ...rest
}: DividerProps) {
  if (orientation === "vertical") {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        className={cn(styles.dividerVertical, className)}
        {...rest}
      />
    );
  }

  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      className={cn(styles.dividerHorizontal, className)}
      {...rest}
    >
      <span className={styles.dividerLine} />
      {label && <span className={styles.dividerLabel}>{label}</span>}
      {label && <span className={styles.dividerLine} />}
    </div>
  );
}
