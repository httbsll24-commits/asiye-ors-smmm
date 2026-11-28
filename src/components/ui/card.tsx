import type { ComponentPropsWithRef } from "react";

type CardAppearance = {
  tone?: "default" | "blue" | "accent";
};

export type CardProps = CardAppearance &
  (
    | (ComponentPropsWithRef<"div"> & { as?: "div" })
    | (ComponentPropsWithRef<"article"> & { as: "article" })
  );

export function Card(props: CardProps) {
  if (props.as === "article") {
    const {
      as: Component,
      tone = "default",
      className,
      ...nativeProps
    } = props;

    return (
      <Component
        {...nativeProps}
        className={["ui-card", `ui-card--${tone}`, className]
          .filter(Boolean)
          .join(" ")}
      />
    );
  }

  const {
    as: Component = "div",
    tone = "default",
    className,
    ...nativeProps
  } = props;

  return (
    <Component
      {...nativeProps}
      className={["ui-card", `ui-card--${tone}`, className]
        .filter(Boolean)
        .join(" ")}
    />
  );
}
