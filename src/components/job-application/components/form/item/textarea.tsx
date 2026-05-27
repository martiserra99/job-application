import { useId } from "react";
import { useFormContext, Controller } from "react-hook-form";
import { cva } from "class-variance-authority";
import * as Label from "@radix-ui/react-label";

const textareaVariants = cva(
  "w-full resize-none rounded-lg border bg-white px-4 py-3 text-sm font-medium text-gray-950 transition-all outline-none placeholder:text-gray-400",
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

export interface Textarea {
  type: "textarea";
  name: string;
  label: string;
  placeholder: string;
  required?: boolean;
}

export function TextareaView({ name, label, placeholder, required }: Textarea) {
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
            <textarea
              {...field}
              id={id}
              placeholder={placeholder}
              rows={8}
              className={textareaVariants({ error: !!fieldState.error })}
            />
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
