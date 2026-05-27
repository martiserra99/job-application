import { useId } from "react";
import { useFormContext, Controller } from "react-hook-form";
import { cva } from "class-variance-authority";
import { CheckIcon } from "lucide-react";
import * as Label from "@radix-ui/react-label";
import * as ToggleGroup from "@radix-ui/react-toggle-group";

const pillVariants = cva(
  "group inline-flex items-center rounded-full border bg-white px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 data-[state=on]:border-emerald-400 data-[state=on]:bg-emerald-50 data-[state=on]:text-emerald-700",
  {
    variants: {
      error: {
        false:
          "border-gray-200 text-gray-500 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-700 focus-visible:ring-emerald-400",
        true: "border-red-300 text-red-500 hover:border-red-400 hover:bg-red-50 hover:text-red-700 focus-visible:ring-red-400",
      },
    },
    defaultVariants: { error: false },
  },
);

export interface PillChoice {
  type: "pillChoice";
  name: string;
  label: string;
  options: {
    value: string;
    label: string;
  }[];
  required?: boolean;
}

export function PillChoiceView({ name, label, options, required }: PillChoice) {
  const id = useId();
  const { control } = useFormContext();
  return (
    <div>
      <Controller
        control={control}
        name={name}
        render={({ field, fieldState }) => {
          const selected: string[] = field.value ?? [];
          return (
            <>
              <Label.Root
                htmlFor={id}
                className="mb-3 block truncate text-sm font-semibold text-gray-700"
              >
                {label}
                {required && <span className="ml-0.5 text-emerald-500">*</span>}
                {selected.length > 0 && (
                  <span className="ml-2 font-medium text-gray-400">
                    {selected.length} selected
                  </span>
                )}
              </Label.Root>
              <ToggleGroup.Root
                id={id}
                type="multiple"
                value={selected}
                onValueChange={field.onChange}
                className="flex flex-wrap gap-2"
              >
                {options.map(({ value, label: optLabel }) => (
                  <ToggleGroup.Item
                    key={value}
                    value={value}
                    className={pillVariants({ error: !!fieldState.error })}
                  >
                    <CheckIcon
                      className="h-3 w-0 overflow-hidden text-emerald-500 opacity-0 transition-all group-data-[state=on]:mr-1.5 group-data-[state=on]:w-3 group-data-[state=on]:opacity-100"
                      strokeWidth={3}
                    />
                    {optLabel}
                  </ToggleGroup.Item>
                ))}
              </ToggleGroup.Root>
              {fieldState.error && (
                <p className="mt-1.5 text-xs font-medium text-red-500">
                  {fieldState.error.message}
                </p>
              )}
            </>
          );
        }}
      />
    </div>
  );
}
