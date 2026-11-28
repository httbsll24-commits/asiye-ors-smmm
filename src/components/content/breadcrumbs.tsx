import Link from "next/link";
import { ChevronRight } from "lucide-react";
import styles from "./interior.module.css";

export type BreadcrumbItem = Readonly<{
  label: string;
  href?: string;
}>;

export type BreadcrumbsProps = Readonly<{
  items: readonly BreadcrumbItem[];
}>;

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  if (items.length === 0) return null;

  return (
    <nav className={styles.breadcrumbs} aria-label="İçerik yolu">
      <ol>
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;

          return (
            <li key={`${item.label}-${index}`}>
              {index > 0 && (
                <ChevronRight size={14} strokeWidth={1.5} aria-hidden="true" />
              )}
              {isCurrent ? (
                <span aria-current="page">{item.label}</span>
              ) : item.href ? (
                <Link href={item.href}>{item.label}</Link>
              ) : (
                <span>{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
