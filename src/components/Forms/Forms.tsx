import {
  forwardRef,
  useId,
  type ChangeEvent,
  type DragEvent,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
  useState,
} from "react";
import { Upload } from "lucide-react";
import { cn } from "../../utils/cn";
import styles from "./Forms.module.css";

export interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
  rightSlot?: ReactNode;
}

export const FormField = forwardRef<HTMLInputElement, FormFieldProps>(
  function FormField({ label, hint, error, rightSlot, id, className, ...rest }, ref) {
    const autoId = useId();
    const inputId = id ?? autoId;
    const msgId = `${inputId}-msg`;

    return (
      <div className={cn(styles.field, className)}>
        <div className={styles.labelRow}>
          <label htmlFor={inputId} className={styles.label}>
            {label}
          </label>
          {rightSlot}
        </div>
        <input
          ref={ref}
          id={inputId}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error || hint ? msgId : undefined}
          className={cn(styles.input, error && styles.inputError)}
          {...rest}
        />
        {(error || hint) && (
          <span id={msgId} className={error ? styles.errorText : styles.hintText}>
            {error ?? hint}
          </span>
        )}
      </div>
    );
  },
);

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
  counter?: ReactNode;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  function TextArea({ label, hint, error, counter, id, className, ...rest }, ref) {
    const autoId = useId();
    const areaId = id ?? autoId;
    const msgId = `${areaId}-msg`;

    return (
      <div className={cn(styles.field, className)}>
        {(label || counter) && (
          <div className={styles.labelRow}>
            {label ? (
              <label htmlFor={areaId} className={styles.label}>
                {label}
              </label>
            ) : (
              <span />
            )}
            {counter && <span className={styles.counter}>{counter}</span>}
          </div>
        )}
        <textarea
          ref={ref}
          id={areaId}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error || hint ? msgId : undefined}
          className={cn(styles.textarea, error && styles.inputError)}
          {...rest}
        />
        {(error || hint) && (
          <span id={msgId} className={error ? styles.errorText : styles.hintText}>
            {error ?? hint}
          </span>
        )}
      </div>
    );
  },
);

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: ReactNode;
  description?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox({ label, description, id, className, ...rest }, ref) {
    const autoId = useId();
    const checkId = id ?? autoId;

    return (
      <label htmlFor={checkId} className={cn(styles.checkboxWrap, className)}>
        <input ref={ref} id={checkId} type="checkbox" className={styles.checkbox} {...rest} />
        <span className={styles.checkboxCopy}>
          <span className={styles.checkboxLabel}>{label}</span>
          {description && <span className={styles.hintText}>{description}</span>}
        </span>
      </label>
    );
  },
);

export interface DropZoneProps {
  title: string;
  description?: string;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  onFilesSelected?: (files: FileList) => void;
  className?: string;
}

export function DropZone({
  title,
  description,
  accept,
  multiple = false,
  disabled = false,
  onFilesSelected,
  className,
}: DropZoneProps) {
  const [dragging, setDragging] = useState(false);
  const inputId = useId();

  const handleDragOver = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    if (!disabled) setDragging(true);
  };

  const handleDragLeave = () => setDragging(false);

  const handleDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setDragging(false);
    if (!disabled && e.dataTransfer.files?.length) {
      onFilesSelected?.(e.dataTransfer.files);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      onFilesSelected?.(e.target.files);
    }
  };

  return (
    <label
      htmlFor={inputId}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        styles.dropZone,
        dragging && styles.dropZoneDragging,
        disabled && styles.dropZoneDisabled,
        className,
      )}
    >
      <input
        id={inputId}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={handleChange}
        className={styles.srOnly}
      />
      <Upload size={20} aria-hidden="true" className={styles.dropIcon} />
      <span className={styles.dropTitle}>{title}</span>
      {description && <span className={styles.dropDesc}>{description}</span>}
    </label>
  );
}
