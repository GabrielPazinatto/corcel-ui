import {
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { cn } from "../../utils/cn";
import styles from "./Overlay.module.css";

export type TooltipPlacement = "top" | "bottom" | "left" | "right";

export interface TooltipProps {
  content: ReactNode;
  placement?: TooltipPlacement;
  children: ReactNode;
  className?: string;
}

export function Tooltip({
  content,
  placement = "top",
  children,
  className,
}: TooltipProps) {
  const tipId = useId();

  return (
    <span className={cn(styles.tooltipWrap, className)} aria-describedby={tipId}>
      {children}
      <span id={tipId} role="tooltip" className={cn(styles.tooltip, styles[`tip_${placement}`])}>
        {content}
      </span>
    </span>
  );
}

export interface DropdownMenuProps {
  trigger: (props: { open: boolean; toggle: () => void }) => ReactNode;
  align?: "left" | "right";
  children: ReactNode | ((helpers: { close: () => void }) => ReactNode);
  className?: string;
}

export function DropdownMenu({
  trigger,
  align = "right",
  children,
  className,
}: DropdownMenuProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div ref={wrapRef} className={cn(styles.dropdownWrap, className)}>
      {trigger({ open, toggle: () => setOpen((o) => !o) })}
      {open && (
        <div role="menu" className={cn(styles.dropdownPanel, styles[`align_${align}`])}>
          {typeof children === "function" ? children({ close }) : children}
        </div>
      )}
    </div>
  );
}
