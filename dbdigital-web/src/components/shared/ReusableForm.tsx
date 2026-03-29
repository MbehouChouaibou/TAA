"use client";

import { FormBuilder } from "@/components/forms/FormBuilder";
import type { FormBuilderProps, FormFieldConfig } from "@/types/forms";
import type { FormEvent } from "react";

// Backward-compat wrapper for older imports.
export type ReusableField = FormFieldConfig;
export type ReusableFormProps = Omit<FormBuilderProps, "onSubmit"> & {
  onSubmit?: (
    event: FormEvent<HTMLFormElement>,
    values: Record<string, FormDataEntryValue>
  ) => void;
};

export const ReusableForm = ({
  onSubmit,
  ...props
  }: ReusableFormProps) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (!onSubmit) {
      return;
    }

    const formData = new FormData(event.currentTarget);
    const values = Object.fromEntries(formData.entries());

    onSubmit(event, values);
  };

  return <FormBuilder {...props} onSubmit={handleSubmit} />;
};
