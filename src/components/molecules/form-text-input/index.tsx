"use client";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Props } from "@/components/molecules/form-text-input/model";
import { FieldValues } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export const FormTextInput = <T extends FieldValues>({
  control,
  name,
  placeholder,
  label,
  className,
  disabled,
  required,
  onChange,
}: Props<T>) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>
            {label}
            {required && <span className="text-destructive">*</span>}
          </FormLabel>
          <FormControl>
            <Input
              {...field}
              autoComplete="off"
              placeholder={placeholder}
              className={cn("text-input", className)}
              disabled={disabled}
              onChange={(e) => {
                if (onChange) onChange(e);
                field.onChange(e.target.value);
              }}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
