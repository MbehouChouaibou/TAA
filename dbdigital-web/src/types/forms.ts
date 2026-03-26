import type * as React from "react";

type BaseField = {
  name: string;
  label: string;
  id?: string;
  description?: string;
  required?: boolean;
  placeholder?: string;
  className?: string;
  controlClassName?: string;
  labelClassName?: string;
  descriptionClassName?: string;
};

export type InputField = BaseField & {
  type: "input";
  inputType?: React.HTMLInputTypeAttribute;
  defaultValue?: string;
};

export type DateField = BaseField & {
  type: "date";
  defaultValue?: string;
};

export type TextareaField = BaseField & {
  type: "textarea";
  defaultValue?: string;
  rows?: number;
};

export type SelectField = BaseField & {
  type: "select";
  options: Array<{ label: string; value: string }>;
  defaultValue?: string;
};

export type CheckboxField = BaseField & {
  type: "checkbox";
  defaultChecked?: boolean;
  value?: string;
};

export type FormFieldConfig =
  | InputField
  | DateField
  | TextareaField
  | SelectField
  | CheckboxField;

// Backward-compat alias for older imports.
export type ReusableField = FormFieldConfig;

export type FormBuilderProps = {
  title: string;
  description?: string;
  onSubmit?: (event: React.FormEvent<HTMLFormElement>) => void;
  children?: React.ReactNode;
  fields?: FormFieldConfig[];
  submitLabel?: string;
  secondaryLabel?: string;
  onSecondaryAction?: () => void;
  footerNote?: React.ReactNode;
  extraContent?: React.ReactNode;
  className?: string;
  contentClassName?: string;
};
