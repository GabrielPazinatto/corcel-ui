import type { ReactNode } from "react";
import { cn } from "../../utils/cn";
import styles from "./Table.module.css";

export interface TableColumn<T> {
  key: string;
  header: ReactNode;
  align?: "left" | "center" | "right";
  numeric?: boolean;
  width?: string;
  render: (row: T) => ReactNode;
}

export interface GenericTableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  rowKey: (row: T) => string | number;
  emptyState?: ReactNode;
  dense?: boolean;
  onRowClick?: (row: T) => void;
  className?: string;
}

export function GenericTable<T>({
  columns,
  data,
  rowKey,
  emptyState,
  dense = false,
  onRowClick,
  className,
}: GenericTableProps<T>) {
  return (
    <div className={cn(styles.tableWrap, className)}>
      <table className={cn(styles.table, dense && styles.dense)}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                style={{ width: col.width, textAlign: col.align ?? "left" }}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className={styles.emptyCell}>
                {emptyState ?? "Nenhum registro encontrado."}
              </td>
            </tr>
          ) : (
            data.map((row) => (
              <tr
                key={rowKey(row)}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={onRowClick ? styles.clickableRow : undefined}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    style={{ textAlign: col.align ?? "left" }}
                    className={col.numeric ? styles.numeric : undefined}
                  >
                    {col.render(row)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
