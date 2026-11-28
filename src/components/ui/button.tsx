import type { ComponentPropsWithRef, ReactNode } from "react";

export type ButtonProps = Omit<ComponentPropsWithRef<"button">, "children"> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "accent";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  loadingText?: string;
  icon?: ReactNode;
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  loadingText = "Yükleniyor…",
  icon,
  disabled = false,
  type = "button",
  className,
  "aria-busy": ariaBusy,
  ...nativeProps
}: ButtonProps) {
  const classes = [
    "ui-button",
    `ui-button--${variant}`,
    `ui-button--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      {...nativeProps}
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || ariaBusy}
    >
      {loading ? (
        <span className="ui-button__spinner" aria-hidden="true" />
      ) : (
        icon && <span aria-hidden="true">{icon}</span>
      )}
      <span>{loading ? loadingText : children}</span>
    </button>
  );
}
