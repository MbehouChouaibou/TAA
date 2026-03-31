"use client";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import type {
  FormBuilderProps,
  FormFieldConfig,
} from "@/types/ui/form";

export const FormBuilder = ({
  title,
  description,
  onSubmit,
  children,
  fields,
  submitLabel,
  secondaryLabel,
  onSecondaryAction,
  footerNote,
  extraContent,
  className,
  contentClassName,
}: FormBuilderProps) => {
  const renderField = (field: FormFieldConfig) => {
    const fieldId = field.id ?? field.name;

    if (field.type === "checkbox") {
      return (
        <Field
          key={field.name}
          orientation="horizontal"
          className={cn("items-center", field.className)}
        >
          <Checkbox
            id={fieldId}
            name={field.name}
            defaultChecked={field.defaultChecked}
            required={field.required}
            value={field.value}
            className={cn(field.controlClassName)}
          />
          <FieldLabel
            htmlFor={fieldId}
            className={cn("font-normal", field.labelClassName)}
          >
            {field.label}
          </FieldLabel>
          {field.description ? (
            <FieldDescription className={cn(field.descriptionClassName)}>
              {field.description}
            </FieldDescription>
          ) : null}
        </Field>
      );
    }

    return (
      <Field key={field.name} className={cn(field.className)}>
        <FieldLabel
          htmlFor={fieldId}
          className={cn(field.labelClassName)}
        >
          {field.label}
        </FieldLabel>
        {field.type === "select" ? (
          <Select
            id={fieldId}
            name={field.name}
            required={field.required}
            defaultValue={field.defaultValue}
          >
            <SelectTrigger
              id={fieldId}
              className={cn(field.controlClassName)}
            >
              <SelectValue placeholder={field.placeholder} />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {field.options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        ) : field.type === "textarea" ? (
          <Textarea
            id={fieldId}
            name={field.name}
            placeholder={field.placeholder}
            rows={field.rows}
            defaultValue={field.defaultValue}
            required={field.required}
            className={cn(field.controlClassName)}
          />
        ) : (
          <Input
            id={fieldId}
            name={field.name}
            type={
              field.type === "date" ? "date" : field.inputType ?? "text"
            }
            placeholder={field.placeholder}
            defaultValue={field.defaultValue}
            required={field.required}
            className={cn(field.controlClassName)}
          />
        )}
        {field.description ? (
          <FieldDescription className={cn(field.descriptionClassName)}>
            {field.description}
          </FieldDescription>
        ) : null}
      </Field>
    );
  };

  const hasFields = Array.isArray(fields) && fields.length > 0;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    if (!onSubmit) {
      return;
    }

    const formData = new FormData(event.currentTarget);
    const values = Object.fromEntries(formData.entries());

    onSubmit(event, values);
  };

  return (
    <div className={cn("w-full", className)}>
      <form onSubmit={handleSubmit}>
        <FieldGroup>
          <FieldSet>
            <FieldLegend className="text-slate-900 text-xl text-center">
              {title}
            </FieldLegend>
            {description ? (
              <FieldDescription className="text-slate-600 text-center">
                {description}
              </FieldDescription>
            ) : null}
            <FieldGroup className={cn("space-y-5 mt-6", contentClassName)}>
              {hasFields ? fields.map(renderField) : children}
              {extraContent}
            </FieldGroup>
          </FieldSet>

          {submitLabel || secondaryLabel ? (
            <>
              <FieldSeparator className="bg-slate-200" />
              <Field orientation="horizontal" className="flex-col gap-3">
                {submitLabel ? (
                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90"
                  >
                    {submitLabel}
                  </Button>
                ) : null}
                {secondaryLabel ? (
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full border-slate-300 text-slate-700 hover:bg-slate-50"
                    onClick={onSecondaryAction}
                  >
                    {secondaryLabel}
                  </Button>
                ) : null}
              </Field>
            </>
          ) : null}

          {footerNote ? (
            <div className="mt-6 pt-4 border-t border-slate-200">
              {footerNote}
            </div>
          ) : null}
        </FieldGroup>
      </form>
    </div>
  );
};
