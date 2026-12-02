import { useState, type FormEvent, type HTMLAttributes, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, Minus, Plus } from "lucide-react";
import { LayerBar } from "../Brand/LayerBar";
import { Button } from "../Button/Button";
import { IconButton } from "../IconButton/IconButton";
import { Kbd } from "../Badge/Badge";
import { cn } from "../../utils/cn";
import styles from "./AnnotatedText.module.css";

export interface ReadingSurfaceProps extends HTMLAttributes<HTMLElement> {
  title?: string;
  meta?: ReactNode;
  actions?: ReactNode;
  allowFontResize?: boolean;
  defaultFontSizePx?: number;
  decreaseFontLabel?: string;
  increaseFontLabel?: string;
  children: ReactNode;
}

export function ReadingSurface({
  title,
  meta,
  actions,
  allowFontResize = true,
  defaultFontSizePx = 18,
  decreaseFontLabel = "Diminuir tamanho da fonte",
  increaseFontLabel = "Aumentar tamanho da fonte",
  className,
  children,
  ...rest
}: ReadingSurfaceProps) {
  const [fontSize, setFontSize] = useState(defaultFontSizePx);

  return (
    <article className={cn(styles.readingSurface, className)} {...rest}>
      <LayerBar size="md" fullWidth className={styles.topLayerBar} />
      {(title || meta || actions || allowFontResize) && (
        <header className={styles.readingHeader}>
          <div className={styles.readingTitleGroup}>
            {title && <h2 className={styles.readingTitle}>{title}</h2>}
            {meta && <div className={styles.readingMeta}>{meta}</div>}
          </div>
          <div className={styles.readingActions}>
            {allowFontResize && (
              <div className={styles.fontControls}>
                <IconButton
                  icon={<Minus size={14} />}
                  aria-label={decreaseFontLabel}
                  size="sm"
                  onClick={() => setFontSize((s) => Math.max(14, s - 1))}
                  disabled={fontSize <= 14}
                />
                <span className={styles.fontSizeReadout}>{fontSize}px</span>
                <IconButton
                  icon={<Plus size={14} />}
                  aria-label={increaseFontLabel}
                  size="sm"
                  onClick={() => setFontSize((s) => Math.min(24, s + 1))}
                  disabled={fontSize >= 24}
                />
              </div>
            )}
            {actions}
          </div>
        </header>
      )}
      <div className={styles.readingBody} style={{ fontSize: `${fontSize}px` }}>
        {children}
      </div>
    </article>
  );
}

export type TextTokenStatus = "default" | "candidate" | "resolved";

export interface TextTokenProps {
  children: ReactNode;
  status?: TextTokenStatus;
  selected?: boolean;
  onSelect?: () => void;
  popover?: ReactNode;
  className?: string;
}

export function TextToken({
  children,
  status = "default",
  selected = false,
  onSelect,
  popover,
  className,
}: TextTokenProps) {
  return (
    <span className={styles.tokenAnchor}>
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={selected}
        className={cn(
          styles.token,
          styles[`token_${status}`],
          selected && styles.tokenSelected,
          className,
        )}
      >
        {children}
      </button>
      {selected && popover}
    </span>
  );
}

export interface TokenSuggestion {
  value: string;
  source?: string;
  confidence?: string;
  shortcut?: string;
}

export interface TokenActionPopoverProps {
  tokenText: string;
  headerBadge?: ReactNode;
  suggestions: TokenSuggestion[];
  manualPlaceholder?: string;
  applyLabel?: string;
  keepOriginalLabel?: string;
  whitelistLabel?: string;
  prevLabel?: string;
  nextLabel?: string;
  onApply: (value: string) => void;
  onKeepOriginal?: () => void;
  onWhitelist?: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  className?: string;
}

export function TokenActionPopover({
  tokenText,
  headerBadge,
  suggestions,
  manualPlaceholder = "Digite outra normalização...",
  applyLabel = "Aplicar",
  keepOriginalLabel = "Manter",
  whitelistLabel = "Whitelist",
  prevLabel = "Token anterior",
  nextLabel = "Próximo token pendente",
  onApply,
  onKeepOriginal,
  onWhitelist,
  onPrev,
  onNext,
  className,
}: TokenActionPopoverProps) {
  const [manualValue, setManualValue] = useState(suggestions[0]?.value ?? tokenText);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = manualValue.trim();
    if (trimmed) onApply(trimmed);
  };

  return (
    <div
      role="dialog"
      aria-label={`Normalizar ${tokenText}`}
      className={cn(styles.popover, className)}
    >
      <div className={styles.popoverHeader}>
        <span className={styles.popoverToken}>“{tokenText}”</span>
        {headerBadge}
      </div>

      {suggestions.length > 0 && (
        <div className={styles.suggestionList}>
          {suggestions.map((sug, idx) => (
            <button
              key={sug.value}
              type="button"
              onClick={() => onApply(sug.value)}
              className={cn(styles.suggestionItem, idx === 0 && styles.suggestionBest)}
            >
              <span className={styles.suggestionMain}>
                <Kbd>{sug.shortcut ?? String(idx + 1)}</Kbd>
                <strong>{sug.value}</strong>
              </span>
              <span className={styles.suggestionMeta}>
                {[sug.confidence, sug.source].filter(Boolean).join(" · ")}
              </span>
            </button>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.manualForm}>
        <input
          type="text"
          value={manualValue}
          onChange={(e) => setManualValue(e.target.value)}
          placeholder={manualPlaceholder}
          aria-label={manualPlaceholder}
          className={styles.manualInput}
        />
        <Button type="submit" variant="highlight" size="sm" leftIcon={<Check size={14} />}>
          {applyLabel}
        </Button>
      </form>

      <div className={styles.popoverFooter}>
        <div className={styles.footerActions}>
          {onKeepOriginal && (
            <Button variant="secondary" size="sm" onClick={onKeepOriginal}>
              {keepOriginalLabel} <Kbd>K</Kbd>
            </Button>
          )}
          {onWhitelist && (
            <Button variant="secondary" size="sm" onClick={onWhitelist}>
              {whitelistLabel} <Kbd>W</Kbd>
            </Button>
          )}
        </div>
        {(onPrev || onNext) && (
          <div className={styles.footerActions}>
            {onPrev && (
              <IconButton icon={<ArrowLeft size={14} />} aria-label={prevLabel} size="sm" onClick={onPrev} />
            )}
            {onNext && (
              <IconButton icon={<ArrowRight size={14} />} aria-label={nextLabel} size="sm" onClick={onNext} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
