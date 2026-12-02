import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "../../utils/cn";
import styles from "./IconButton.module.css";

export type IconButtonVariant = "subtle" | "ghost" | "rail" | "highlight" | "danger";
export type IconButtonSize = "sm" | "md" | "lg";

export interface IconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  icon: ReactNode;
  "aria-label": string;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  active?: boolean;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  function IconButton(
    {
      icon,
      variant = "subtle",
      size = "md",
      active = false,
      className,
      type = "button",
      title,
      ...rest
    },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type={type}
        title={title ?? rest["aria-label"]}
        aria-pressed={active || undefined}
        className={cn(
          styles.iconButton,
          styles[`variant_${variant}`],
          styles[`size_${size}`],
          active && styles.active,
          className,
        )}
        {...rest}
      >
        {icon}
      </button>
    );
  },
);
