import { useId } from "react";
import { useFormContext, Controller } from "react-hook-form";
import { cva } from "class-variance-authority";
import * as Label from "@radix-ui/react-label";
import * as RadioGroup from "@radix-ui/react-radio-group";

const cardVariants = cva(
  "group flex flex-1 basis-28 flex-col items-start rounded-xl border bg-white p-4 text-left transition-all duration-150 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 data-[state=checked]:border-emerald-400 data-[state=checked]:bg-emerald-50",
  {
    variants: {
      error: {
        false:
          "border-gray-200 hover:border-gray-300 hover:bg-gray-50 focus-visible:ring-emerald-400",
        true: "border-red-300 hover:border-red-400 hover:bg-red-50 focus-visible:ring-red-400",
      },
    },
    defaultVariants: { error: false },
  },
);

const circleVariants = cva("mb-2 size-2.5 rounded-full transition-colors", {
  variants: {
    error: {
      false: "bg-gray-200 group-data-[state=checked]:bg-emerald-500",
      true: "bg-red-200 group-data-[state=checked]:bg-emerald-500",
    },
  },
  defaultVariants: { error: false },
});

const labelVariants = cva("text-xs font-bold", {
  variants: {
    error: {
      false: "text-gray-900 group-data-[state=checked]:text-emerald-700",
      true: "text-red-700 group-data-[state=checked]:text-emerald-700",
    },
  },
  defaultVariants: { error: false },
});

const hintVariants = cva("mt-0.5 text-[10px] font-medium", {
  variants: {
    error: {
      false: "text-gray-500 group-data-[state=checked]:text-emerald-500",
      true: "text-red-500 group-data-[state=checked]:text-emerald-500",
    },
  },
  defaultVariants: { error: false },
});

export interface CardChoice {
  type: "cardChoice";
  name: string;
  label: string;
  options: {
    value: string;
    label: string;
    hint: string;
  }[];
  required?: boolean;
}

export function CardChoiceView({ name, label, options, required }: CardChoice) {
  const id = useId();
  const { control } = useFormContext();
  return (
    <div>
      <Label.Root
        htmlFor={id}
        className="mb-3 block truncate text-sm font-semibold text-gray-700"
      >
        {label}
        {required && <span className="ml-0.5 text-emerald-500">*</span>}
      </Label.Root>
      <Controller
        control={control}
        name={name}
        render={({ field, fieldState }) => (
          <>
            <RadioGroup.Root
              id={id}
              value={field.value}
              onValueChange={field.onChange}
              className="flex flex-wrap gap-3"
            >
              {options.map(({ value, label, hint }) => (
                <RadioGroup.Item
                  key={value}
                  value={value}
                  className={cardVariants({ error: !!fieldState.error })}
                >
                  <div
                    className={circleVariants({ error: !!fieldState.error })}
                  />
                  <p className={labelVariants({ error: !!fieldState.error })}>
                    {label}
                  </p>
                  <p className={hintVariants({ error: !!fieldState.error })}>
                    {hint}
                  </p>
                </RadioGroup.Item>
              ))}
            </RadioGroup.Root>
            {fieldState.error && (
              <p className="mt-1.5 text-xs font-medium text-red-500">
                {fieldState.error.message}
              </p>
            )}
          </>
        )}
      />
    </div>
  );
}
