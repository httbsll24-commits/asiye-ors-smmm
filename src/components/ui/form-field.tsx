"use client";

import { useId, type ComponentPropsWithRef, type ReactNode } from "react";

type FieldDescription = {
  label: ReactNode;
  hint?: ReactNode;
  error?: string;
  wrapperClassName?: string;
};

export type FormFieldProps = FieldDescription &
  (
    | (Omit<ComponentPropsWithRef<"input">, "children"> & { as?: "input" })
    | (Omit<ComponentPropsWithRef<"textarea">, "children"> & { as: "textarea" })
  );

export function FormField({
  label,
  hint,
  error,
  wrapperClassName,
  id: providedId,
  className,
  required,
  "aria-describedby": externalDescription,
  "aria-invalid": externalInvalid,
  ...controlProps
}: FormFieldProps) {
  const generatedId = useId();
  const fieldId = providedId ?? `field-${generatedId}`;
  const hasHint =
    hint != null && typeof hint !== "boolean" && hint !== "";
  const hasError = typeof error === "string" && error.trim().length > 0;
  const hintId = `${fieldId}-hint`;
  const errorId = `${fieldId}-error`;
  const descriptionIds = [
    ...(externalDescription?.split(/\s+/) ?? []),
    hasHint ? hintId : undefined,
    hasError ? errorId : undefined,
  ].filter((descriptionId): descriptionId is string => Boolean(descriptionId));
  const describedBy = [...new Set(descriptionIds)].join(" ") || undefined;

  const sharedControlProps = {
    id: fieldId,
    className: ["ui-field__control", className].filter(Boolean).join(" "),
    required,
    "aria-describedby": describedBy,
    "aria-invalid": hasError ? true : externalInvalid,
  };

  let control: ReactNode;

  if (controlProps.as === "textarea") {
    const { as: Control, ...nativeProps } = controlProps;
    control = <Control {...nativeProps} {...sharedControlProps} />;
  } else {
    const { as: Control = "input", ...nativeProps } = controlProps;
    control = <Control {...nativeProps} {...sharedControlProps} />;
  }

  return (
    <div className={["ui-field", wrapperClassName].filter(Boolean).join(" ")}>
      <label className="ui-field__label" htmlFor={fieldId}>
        {label}
        {required && <span aria-hidden="true"> (zorunlu)</span>}
      </label>
      {control}
      {hasHint && (
        <p className="ui-field__hint" id={hintId}>
          {hint}
        </p>
      )}
      {hasError && (
        <p className="ui-field__error" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
