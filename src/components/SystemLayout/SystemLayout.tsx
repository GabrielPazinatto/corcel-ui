import { useState, type ReactNode } from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { CorcelLogo } from "../Brand/CorcelLogo";
import { IconButton } from "../IconButton/IconButton";
import { cn } from "../../utils/cn";
import styles from "./SystemLayout.module.css";

export interface SidebarNavItem {
  id: string;
  label: string;
  icon: ReactNode;
  badge?: string | number;
  active?: boolean;
  onClick?: () => void;
  href?: string;
}

export interface SidebarSection {
  id: string;
  label: string;
  items: SidebarNavItem[];
}

export interface SystemLayoutProps {
  brandWordmark?: string;
  brandSlot?: ReactNode;
  sections: SidebarSection[];
  sidebarFooter?: ReactNode;
  headerLeft?: ReactNode;
  headerActions?: ReactNode;
  footer?: ReactNode;
  defaultCollapsed?: boolean;
  collapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  collapseLabel?: string;
  expandLabel?: string;
  skipToContentLabel?: string;
  children: ReactNode;
  className?: string;
}

export function SystemLayout({
  brandWordmark = "corcel",
  brandSlot,
  sections,
  sidebarFooter,
  headerLeft,
  headerActions,
  footer,
  defaultCollapsed = false,
  collapsed: controlledCollapsed,
  onCollapsedChange,
  collapseLabel = "Recolher barra lateral",
  expandLabel = "Expandir barra lateral",
  skipToContentLabel = "Pular para o conteúdo principal",
  children,
  className,
}: SystemLayoutProps) {
  const [internalCollapsed, setInternalCollapsed] = useState(defaultCollapsed);
  const isCollapsed = controlledCollapsed ?? internalCollapsed;

  const toggleCollapsed = () => {
    const next = !isCollapsed;
    if (controlledCollapsed === undefined) {
      setInternalCollapsed(next);
    }
    onCollapsedChange?.(next);
  };

  return (
    <div className={cn(styles.layout, isCollapsed && styles.collapsed, className)}>
      <a href="#cui-main-content" className={styles.skipLink}>
        {skipToContentLabel}
      </a>

      <aside className={styles.sidebar} aria-label="Navegação principal">
        <div className={styles.sidebarTop}>
          {brandSlot ?? (
            <CorcelLogo
              variant={isCollapsed ? "monogram" : "horizontal"}
              tone="inverse"
              size="sm"
              wordmark={brandWordmark}
            />
          )}
          <IconButton
            icon={isCollapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
            aria-label={isCollapsed ? expandLabel : collapseLabel}
            variant="rail"
            size="sm"
            onClick={toggleCollapsed}
          />
        </div>

        <nav className={styles.sidebarNav}>
          {sections.map((section) => (
            <div key={section.id} className={styles.navSection}>
              {!isCollapsed && <div className={styles.sectionLabel}>{section.label}</div>}
              <ul className={styles.navList}>
                {section.items.map((item) => {
                  const content = (
                    <>
                      <span className={styles.navIcon} aria-hidden="true">
                        {item.icon}
                      </span>
                      {!isCollapsed && <span className={styles.navLabel}>{item.label}</span>}
                      {!isCollapsed && item.badge !== undefined && (
                        <span className={styles.navBadge}>{item.badge}</span>
                      )}
                    </>
                  );

                  return (
                    <li key={item.id}>
                      {item.href ? (
                        <a
                          href={item.href}
                          title={isCollapsed ? item.label : undefined}
                          aria-current={item.active ? "page" : undefined}
                          className={cn(styles.navItem, item.active && styles.navItemActive)}
                        >
                          {content}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={item.onClick}
                          title={isCollapsed ? item.label : undefined}
                          aria-current={item.active ? "page" : undefined}
                          className={cn(styles.navItem, item.active && styles.navItemActive)}
                        >
                          {content}
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {sidebarFooter && <div className={styles.sidebarFooter}>{sidebarFooter}</div>}
      </aside>

      <div className={styles.workspace}>
        {(headerLeft || headerActions) && (
          <header className={styles.topbar}>
            <div className={styles.topbarLeft}>{headerLeft}</div>
            <div className={styles.topbarActions}>{headerActions}</div>
          </header>
        )}

        <main id="cui-main-content" className={styles.main}>
          {children}
        </main>

        {footer && <footer className={styles.footer}>{footer}</footer>}
      </div>
    </div>
  );
}
