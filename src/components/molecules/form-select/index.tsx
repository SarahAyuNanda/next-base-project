"use client";

import { Option, Props } from "@/components/molecules/form-select/model";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { FieldValues } from "react-hook-form";

export const FormSelect = <T extends FieldValues>({
  control,
  name,
  placeholder,
  label,
  className,
  disabled,
  required,
  options,
  onValueChange,
}: Props<T>) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        const currentValue =
          typeof field.value === "object" && field.value !== null
            ? (field.value as Option).value
            : field.value;
        return (
          <FormItem>
            <FormLabel>
              {label}
              {required && <span className="text-destructive ml-1">*</span>}
            </FormLabel>
            <FormControl>
              <Select
                disabled={disabled}
                value={currentValue ?? ""}
                onValueChange={(value: string) => {
                  let selectedOption = undefined;
                  if (onValueChange) selectedOption = onValueChange(value);
                  field.onChange(selectedOption ?? value);
                }}
              >
                <SelectTrigger className={cn("select-input", className)}>
                  <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>
                  {options.map((option) => (
                    <SelectItem key={option.id} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormControl>
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
};
