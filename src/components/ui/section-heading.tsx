import type { ComponentPropsWithRef, ReactNode } from "react";

export type SectionHeadingProps = Omit<
  ComponentPropsWithRef<"h2">,
  "children"
> & {
  children: ReactNode;
  level?: 2 | 3 | 4;
  eyebrow?: ReactNode;
  description?: ReactNode;
};

export function SectionHeading({
  children,
  level = 2,
  eyebrow,
  description,
  ...headingProps
}: SectionHeadingProps) {
  const Heading = level === 2 ? "h2" : level === 3 ? "h3" : "h4";

  return (
    <div className="ui-section-heading">
      {eyebrow != null && eyebrow !== false && (
        <p className="ui-section-heading__eyebrow">{eyebrow}</p>
      )}
      <Heading {...headingProps}>{children}</Heading>
      {description != null && description !== false && (
        <p className="ui-section-heading__description">{description}</p>
      )}
    </div>
  );
}
