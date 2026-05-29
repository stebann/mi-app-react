import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { type ComponentProps } from "react";

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface AppSelectProps extends Omit<
  ComponentProps<typeof Select>,
  "children"
> {
  options: (SelectOption | string)[];
  placeholder?: string;
  triggerClassName?: string;
}

function AppSelect({
  options,
  placeholder = "Seleccionar...",
  triggerClassName,
  ...props
}: AppSelectProps) {
  return (
    <Select {...props}>
      <SelectTrigger className={triggerClassName}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((opt) => {
          const isString = typeof opt === "string";
          const value = isString ? opt : opt.value;
          const label = isString ? opt : opt.label;
          const disabled = isString ? false : opt.disabled;

          return (
            <SelectItem key={value} value={value} disabled={disabled}>
              {label}
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
}

export { AppSelect };

