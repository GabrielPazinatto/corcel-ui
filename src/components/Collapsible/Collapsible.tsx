import {
  useId,
  useState,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";
import { ChevronDown } from "lucide-react";
import { Kbd } from "../Badge/Badge";
import { cn } from "../../utils/cn";
import styles from "./Collapsible.module.css";

export interface CollapsibleProps {
  title: ReactNode;
  subtitle?: ReactNode;
  badge?: ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: ReactNode;
  className?: string;
}

export function Collapsible({
  title,
  subtitle,
  badge,
  defaultOpen = false,
  open: controlledOpen,
  onOpenChange,
  children,
  className,
}: CollapsibleProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = controlledOpen ?? internalOpen;
  const contentId = useId();

  const toggle = () => {
    const next = !isOpen;
    if (controlledOpen === undefined) {
      setInternalOpen(next);
    }
    onOpenChange?.(next);
  };

  return (
    <div className={cn(styles.collapsible, className)}>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={toggle}
        className={styles.trigger}
      >
        <div className={styles.triggerText}>
          <span className={styles.title}>{title}</span>
          {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
        </div>
        <div className={styles.triggerRight}>
          {badge}
          <ChevronDown
            size={16}
            aria-hidden="true"
            className={cn(styles.chevron, isOpen && styles.chevronOpen)}
          />
        </div>
      </button>

      {isOpen && (
        <div id={contentId} className={styles.content}>
          {children}
        </div>
      )}
    </div>
  );
}

export interface MenuActionItemProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  label: ReactNode;
  description?: string;
  icon?: ReactNode;
  shortcut?: string;
  variant?: "default" | "danger";
}

export function MenuActionItem({
  label,
  description,
  icon,
  shortcut,
  variant = "default",
  className,
  type = "button",
  ...rest
}: MenuActionItemProps) {
  return (
    <button
      type={type}
      className={cn(
        styles.menuItem,
        variant === "danger" && styles.menuItemDanger,
        className,
      )}
      {...rest}
    >
      {icon && (
        <span className={styles.menuIcon} aria-hidden="true">
          {icon}
        </span>
      )}
      <span className={styles.menuText}>
        <span className={styles.menuLabel}>{label}</span>
        {description && <span className={styles.menuDesc}>{description}</span>}
      </span>
      {shortcut && <Kbd>{shortcut}</Kbd>}
    </button>
  );
}
