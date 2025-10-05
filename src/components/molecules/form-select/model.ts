import { Control, FieldValues, Path } from "react-hook-form";

export interface Option {
  id: string;
  label: string;
  value: string;
}

export interface Props<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  placeholder?: string;
  label?: string;
  className?: string;
  disabled?: boolean;
  required?: boolean;
  options: Option[];
  onValueChange?: (value: string) => void;
}
