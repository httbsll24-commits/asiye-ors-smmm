import type { ComponentPropsWithRef } from "react";

export type ContainerProps = ComponentPropsWithRef<"div"> & {
  size?: "default" | "reading";
};

export function Container({
  size = "default",
  className,
  ...nativeProps
}: ContainerProps) {
  const classes = [
    "ui-container",
    size === "reading" && "ui-container--reading",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <div {...nativeProps} className={classes} />;
}
