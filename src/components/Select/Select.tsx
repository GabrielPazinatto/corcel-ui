import {
  forwardRef,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type SelectHTMLAttributes,
} from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";
import { cn } from "../../utils/cn";
import styles from "./Select.module.css";

export interface SelectOption<TValue extends string = string> {
  value: TValue;
  label: string;
  snippet?: string;
  badge?: string;
  disabled?: boolean;
}

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> {
  label?: string;
  hint?: string;
  error?: string;
  placeholder?: string;
  options: SelectOption[];
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, hint, error, placeholder, options, id, className, ...rest },
  ref,
) {
  const autoId = useId();
  const selectId = id ?? autoId;
  const msgId = `${selectId}-msg`;

  return (
    <div className={cn(styles.field, className)}>
      {label && (
        <label htmlFor={selectId} className={styles.label}>
          {label}
        </label>
      )}
      <div className={styles.selectWrap}>
        <select
          ref={ref}
          id={selectId}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error || hint ? msgId : undefined}
          className={cn(styles.nativeSelect, error && styles.inputError)}
          {...rest}
        >
          {placeholder && (
            <option value="" disabled={rest.required}>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown size={15} aria-hidden="true" className={styles.chevron} />
      </div>
      {(error || hint) && (
        <span id={msgId} className={error ? styles.errorText : styles.hintText}>
          {error ?? hint}
        </span>
      )}
    </div>
  );
});

export interface ComboboxProps<TValue extends string = string> {
  label?: string;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyLabel?: string;
  clearLabel?: string;
  options: SelectOption<TValue>[];
  value: TValue | null;
  onChange: (value: TValue | null) => void;
  clearable?: boolean;
  disabled?: boolean;
  className?: string;
}

export function Combobox<TValue extends string = string>({
  label,
  placeholder = "Selecione uma opção...",
  searchPlaceholder = "Filtrar opções...",
  emptyLabel = "Nenhuma opção encontrada.",
  clearLabel = "Limpar seleção",
  options,
  value,
  onChange,
  clearable = true,
  disabled = false,
  className,
}: ComboboxProps<TValue>) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const inputId = useId();
  const listboxId = `${inputId}-listbox`;

  const selected = useMemo(
    () => options.find((o) => o.value === value) ?? null,
    [options, value],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (o) =>
        o.label.toLowerCase().includes(q) ||
        (o.snippet && o.snippet.toLowerCase().includes(q)) ||
        (o.badge && o.badge.toLowerCase().includes(q)),
    );
  }, [options, query]);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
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

  return (
    <div ref={containerRef} className={cn(styles.field, styles.combobox, className)}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}
      <div className={styles.triggerRow}>
        <button
          id={inputId}
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-controls={listboxId}
          disabled={disabled}
          onClick={() => setOpen((o) => !o)}
          className={cn(styles.trigger, open && styles.triggerOpen)}
        >
          <span className={selected ? styles.triggerValue : styles.triggerPlaceholder}>
            {selected ? selected.label : placeholder}
          </span>
          <span className={styles.triggerMeta}>
            {selected?.badge && <span className={styles.optionBadge}>{selected.badge}</span>}
            <ChevronDown size={15} aria-hidden="true" />
          </span>
        </button>

        {clearable && selected && !disabled && (
          <button
            type="button"
            aria-label={clearLabel}
            onClick={() => onChange(null)}
            className={styles.clearBtn}
          >
            <X size={14} />
          </button>
        )}
      </div>

      {open && (
        <div className={styles.menu}>
          <div className={styles.searchBox}>
            <Search size={14} aria-hidden="true" className={styles.searchIcon} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              autoFocus
              className={styles.searchInput}
            />
          </div>

          <ul id={listboxId} role="listbox" className={styles.optionList}>
            {filtered.length === 0 ? (
              <li className={styles.emptyOption}>{emptyLabel}</li>
            ) : (
              filtered.map((opt) => {
                const isSelected = opt.value === value;
                return (
                  <li key={opt.value} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      disabled={opt.disabled}
                      onClick={() => {
                        onChange(opt.value);
                        setOpen(false);
                        setQuery("");
                      }}
                      className={cn(styles.optionBtn, isSelected && styles.optionSelected)}
                    >
                      <div className={styles.optionMain}>
                        <span className={styles.optionLabel}>{opt.label}</span>
                        {opt.snippet && <span className={styles.optionSnippet}>{opt.snippet}</span>}
                      </div>
                      <span className={styles.optionRight}>
                        {opt.badge && <span className={styles.optionBadge}>{opt.badge}</span>}
                        {isSelected && <Check size={14} aria-hidden="true" />}
                      </span>
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
