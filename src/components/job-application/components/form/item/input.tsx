import { useId } from "react";
import { useFormContext, Controller } from "react-hook-form";
import { cva } from "class-variance-authority";
import * as Label from "@radix-ui/react-label";

import { cn } from "@/src/lib/cn";

const inputVariants = cva(
  "w-full rounded-lg border bg-white px-4 py-3 text-sm font-medium text-gray-950 transition-all outline-none placeholder:text-gray-400",
  {
    variants: {
      error: {
        false:
          "border-gray-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20",
        true: "border-red-300 focus:border-red-400 focus:ring-2 focus:ring-red-400/20",
      },
    },
    defaultVariants: { error: false },
  },
);

export interface Input {
  type: "input";
  name: string;
  label: string;
  start?: React.ReactNode;
  placeholder: string;
  required?: boolean;
}

export function InputView({
  name,
  label,
  start,
  placeholder,
  required,
}: Input) {
  const id = useId();
  const { control } = useFormContext();
  return (
    <div>
      <Label.Root
        htmlFor={id}
        className="mb-1.5 block truncate text-sm font-semibold text-gray-700"
      >
        {label}
        {required && <span className="ml-0.5 text-emerald-500">*</span>}
      </Label.Root>
      <Controller
        control={control}
        name={name}
        render={({ field, fieldState }) => (
          <>
            {start ? (
              <div className="relative">
                <div className="absolute top-1/2 left-3.5 -translate-y-1/2 text-gray-300 [&_svg]:size-4 [&_svg]:text-gray-300">
                  {start}
                </div>
                <input
                  {...field}
                  id={id}
                  type="text"
                  placeholder={placeholder}
                  className={cn(
                    inputVariants({ error: !!fieldState.error }),
                    "pl-10",
                  )}
                />
              </div>
            ) : (
              <input
                {...field}
                id={id}
                type="text"
                placeholder={placeholder}
                className={inputVariants({ error: !!fieldState.error })}
              />
            )}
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
