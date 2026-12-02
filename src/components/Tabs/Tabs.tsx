import { useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "../../utils/cn";
import styles from "./Tabs.module.css";

export interface TabItem {
  id: string;
  label: ReactNode;
  icon?: ReactNode;
  badge?: string | number;
  disabled?: boolean;
  content: ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  defaultActiveId?: string;
  activeId?: string;
  onChange?: (id: string) => void;
  "aria-label"?: string;
  className?: string;
}

export function Tabs({
  items,
  defaultActiveId,
  activeId: controlledActiveId,
  onChange,
  "aria-label": ariaLabel = "Seções",
  className,
}: TabsProps) {
  const baseId = useId();
  const [internalId, setInternalId] = useState(
    defaultActiveId ?? items.find((i) => !i.disabled)?.id ?? "",
  );
  const currentId = controlledActiveId ?? internalId;

  const selectTab = (id: string) => {
    if (controlledActiveId === undefined) {
      setInternalId(id);
    }
    onChange?.(id);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const enabled = items.filter((i) => !i.disabled);
    if (enabled.length === 0) return;

    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const dir = e.key === "ArrowRight" ? 1 : -1;
      let nextIdx = index;
      for (let step = 0; step < items.length; step++) {
        nextIdx = (nextIdx + dir + items.length) % items.length;
        if (!items[nextIdx].disabled) {
          selectTab(items[nextIdx].id);
          break;
        }
      }
    }
  };

  const activeItem = items.find((i) => i.id === currentId) ?? items[0];

  return (
    <div className={cn(styles.tabs, className)}>
      <div role="tablist" aria-label={ariaLabel} className={styles.tabList}>
        {items.map((item, idx) => {
          const isActive = item.id === activeItem?.id;
          return (
            <button
              key={item.id}
              id={`${baseId}-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={isActive ? 0 : -1}
              disabled={item.disabled}
              onClick={() => selectTab(item.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={cn(styles.tab, isActive && styles.tabActive)}
            >
              {item.icon && (
                <span className={styles.icon} aria-hidden="true">
                  {item.icon}
                </span>
              )}
              <span>{item.label}</span>
              {item.badge !== undefined && <span className={styles.badge}>{item.badge}</span>}
            </button>
          );
        })}
      </div>

      {activeItem && (
        <div
          id={`${baseId}-panel-${activeItem.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeItem.id}`}
          className={styles.panel}
        >
          {activeItem.content}
        </div>
      )}
    </div>
  );
}
