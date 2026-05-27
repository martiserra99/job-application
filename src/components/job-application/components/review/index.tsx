import type { OnNext, OnJump } from "@formity/react";
import type { FormStatus } from "../../types/status";

import { ArrowRightIcon } from "lucide-react";

import { Button } from "@/src/components/ui/button";

import { ItemView, type Item } from "./item";

interface ReviewProps {
  heading: string;
  message: string;
  content: Item[];
  button: string;
  onNext: OnNext<Record<never, never>>;
  onJump: OnJump<Record<never, never>>;
  status: FormStatus;
}

export function Review({
  heading,
  message,
  content,
  button,
  onNext,
  onJump,
  status,
}: ReviewProps) {
  return (
    <>
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-2xl px-8 py-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-950">{heading}</h2>
            <p className="mt-1 text-sm font-medium text-gray-400">{message}</p>
          </div>
          <div className="flex flex-col gap-4">
            {content.map((item, i) => (
              <ItemView
                key={i}
                item={item}
                onEdit={(edit) => onJump(edit, {})}
              />
            ))}
          </div>
        </div>
      </div>
      <footer className="shrink-0 border-t border-gray-200 bg-white">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-8 py-4">
          <Button
            disabled={status.submitting}
            className="ml-auto"
            onClick={() => onNext({})}
          >
            {status.submitting ? "Submitting..." : button}
            <ArrowRightIcon className="size-3.5" />
          </Button>
        </div>
      </footer>
    </>
  );
}
