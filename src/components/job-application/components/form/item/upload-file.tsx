import { useId, useRef } from "react";
import { useFormContext, Controller } from "react-hook-form";
import { cva } from "class-variance-authority";
import { UploadIcon, XIcon } from "lucide-react";
import * as Label from "@radix-ui/react-label";

const buttonVariants = cva(
  "flex w-full items-center justify-center gap-2.5 rounded-lg border border-dashed bg-white py-6 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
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

const iconVariants = cva("size-4", {
  variants: {
    error: {
      false: "text-gray-300",
      true: "text-red-300",
    },
  },
  defaultVariants: { error: false },
});

const spanVariants = cva("text-sm font-medium", {
  variants: {
    error: {
      false: "text-gray-400",
      true: "text-red-400",
    },
  },
  defaultVariants: { error: false },
});

export interface UploadFile {
  type: "uploadFile";
  name: string;
  label: string;
  required?: boolean;
}

export function UploadFileView({ name, label, required }: UploadFile) {
  const id = useId();
  const { control } = useFormContext();
  const fileRef = useRef<HTMLInputElement>(null);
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
            <input
              ref={fileRef}
              id={id}
              type="file"
              accept=".pdf"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0] ?? null;
                field.onChange(file);
              }}
            />
            {field.value ? (
              <div className="flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex size-7 items-center justify-center rounded-md bg-emerald-100">
                    <UploadIcon className="size-3.5 text-emerald-600" />
                  </div>
                  <p className="text-sm font-semibold text-emerald-700">
                    {field.value.name}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    field.onChange(null);
                    if (fileRef.current) fileRef.current.value = "";
                  }}
                  className="rounded text-emerald-400 transition-colors outline-none hover:text-emerald-700 focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <XIcon className="size-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className={buttonVariants({ error: !!fieldState.error })}
              >
                <UploadIcon
                  className={iconVariants({ error: !!fieldState.error })}
                />
                <span className={spanVariants({ error: !!fieldState.error })}>
                  Upload PDF
                </span>
              </button>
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
