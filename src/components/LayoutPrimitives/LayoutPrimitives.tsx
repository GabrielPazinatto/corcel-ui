import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";
import { LayerBar } from "../Brand/LayerBar";
import styles from "./LayoutPrimitives.module.css";

export interface StackProps extends HTMLAttributes<HTMLDivElement> {
  direction?: "horizontal" | "vertical";
  gap?: number | string;
  align?: CSSProperties["alignItems"];
  justify?: CSSProperties["justifyContent"];
  wrap?: boolean;
}

export function Stack({
  direction = "vertical",
  gap = 12,
  align,
  justify,
  wrap = false,
  style,
  className,
  children,
  ...rest
}: StackProps) {
  return (
    <div
      className={cn(styles.stack, styles[`dir_${direction}`], wrap && styles.wrap, className)}
      style={{
        gap: typeof gap === "number" ? `${gap}px` : gap,
        alignItems: align,
        justifyContent: justify,
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: "none" | "sm" | "md" | "lg";
  layerAccent?: boolean;
  interactive?: boolean;
}

export function Card({
  padding = "md",
  layerAccent = false,
  interactive = false,
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={cn(
        styles.card,
        styles[`pad_${padding}`],
        interactive && styles.cardInteractive,
        className,
      )}
      {...rest}
    >
      {layerAccent && <LayerBar size="sm" fullWidth className={styles.cardLayerBar} />}
      {children}
    </div>
  );
}

export interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: "h2" | "h3" | "h4";
}

export function CardTitle({ as: Tag = "h3", className, children, ...rest }: CardTitleProps) {
  return (
    <Tag className={cn(styles.cardTitle, className)} {...rest}>
      {children}
    </Tag>
  );
}

export interface SectionHeaderProps extends HTMLAttributes<HTMLDivElement> {
  heading: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
  showLayerBar?: boolean;
}

export function SectionHeader({
  heading,
  subtitle,
  actions,
  showLayerBar = false,
  className,
  ...rest
}: SectionHeaderProps) {
  return (
    <div className={cn(styles.sectionHeader, className)} {...rest}>
      <div className={styles.sectionHeaderMain}>
        <h2 className={styles.sectionHeading}>{heading}</h2>
        {showLayerBar && <LayerBar size="sm" />}
        {subtitle && <p className={styles.sectionSubtitle}>{subtitle}</p>}
      </div>
      {actions && <div className={styles.sectionActions}>{actions}</div>}
    </div>
  );
}

export interface MetricCardProps extends HTMLAttributes<HTMLDivElement> {
  label: string;
  value: string | number;
  detail?: string;
  icon?: ReactNode;
  tone?: "default" | "contexto" | "corpus";
}

export function MetricCard({
  label,
  value,
  detail,
  icon,
  tone = "default",
  className,
  ...rest
}: MetricCardProps) {
  return (
    <div className={cn(styles.metricCard, className)} {...rest}>
      <div className={styles.metricTop}>
        <span className={styles.metricLabel}>{label}</span>
        {icon && <span className={styles.metricIcon} aria-hidden="true">{icon}</span>}
      </div>
      <div className={cn(styles.metricValue, tone !== "default" && styles[`tone_${tone}`])}>
        {value}
      </div>
      {detail && <div className={styles.metricDetail}>{detail}</div>}
    </div>
  );
}

export interface FilterGridProps extends HTMLAttributes<HTMLDivElement> {
  minColumnWidth?: number;
  gap?: number;
}

export function FilterGrid({
  minColumnWidth = 260,
  gap = 16,
  style,
  className,
  children,
  ...rest
}: FilterGridProps) {
  return (
    <div
      className={cn(styles.filterGrid, className)}
      style={{
        gridTemplateColumns: `repeat(auto-fit, minmax(${minColumnWidth}px, 1fr))`,
        gap: `${gap}px`,
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
