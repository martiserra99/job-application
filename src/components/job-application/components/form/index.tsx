import type { FieldValues, DefaultValues, Resolver } from "react-hook-form";
import type { OnNext, OnJump } from "@formity/react";

import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { useForm, FormProvider } from "react-hook-form";

import { Button } from "@/src/components/ui/button";

import { ItemView, type Item } from "./item";

interface FormProps<T extends FieldValues> {
  defaultValues: DefaultValues<T>;
  resolver: Resolver<T>;
  heading: string;
  message: string;
  content: Item[];
  buttons: {
    back: string | null;
    next: string;
    edit: string;
  };
  onNext: OnNext<T>;
  onJump: OnJump<T>;
  prevId: string | null;
  edit: boolean;
}

export function Form<T extends FieldValues>({
  defaultValues,
  resolver,
  heading,
  message,
  content,
  buttons,
  onNext,
  onJump,
  prevId,
  edit,
}: FormProps<T>) {
  const form = useForm({ defaultValues, resolver });
  return (
    <form
      noValidate
      autoComplete="off"
      onSubmit={form.handleSubmit((fields) => {
        if (edit) onJump("review", fields);
        else onNext(fields);
      })}
      className="@container flex min-h-0 flex-1 flex-col"
    >
      <FormProvider {...form}>
        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-2xl px-8 py-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-950">{heading}</h2>
              <p className="mt-1 text-sm font-medium text-gray-400">
                {message}
              </p>
            </div>
            <div className="flex flex-col gap-5">
              {content.map((item, i) => (
                <ItemView key={i} {...item} />
              ))}
            </div>
          </div>
        </div>
        <footer className="shrink-0 border-t border-gray-100 bg-white">
          <div className="mx-auto flex max-w-2xl items-center px-8 py-4">
            {buttons.back && !edit && (
              <button
                type="button"
                onClick={() => onJump(prevId, form.getValues())}
                className="inline-flex items-center gap-2 rounded text-sm font-medium text-gray-400 transition-colors outline-none hover:text-gray-700 focus-visible:ring-2 focus-visible:ring-gray-400/50 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:text-gray-400"
              >
                <ArrowLeftIcon className="size-3.5" /> {buttons.back}
              </button>
            )}
            <Button className="ml-auto">
              {edit ? buttons.edit : buttons.next}
              <ArrowRightIcon className="size-3.5" />
            </Button>
          </div>
        </footer>
      </FormProvider>
    </form>
  );
}
