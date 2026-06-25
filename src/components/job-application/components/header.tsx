import type { Step } from "../types/step";

import { Fragment } from "react";
import { BriefcaseIcon, CheckIcon } from "lucide-react";
import { cva } from "class-variance-authority";

const steps = ["Personal", "Experience", "Skills", "Cover Letter"];

const connectorVariants = cva(
  "mt-3 h-px flex-1 transition-colors duration-500",
  {
    variants: {
      state: {
        done: "bg-emerald-400",
        active: "bg-emerald-400",
        pending: "bg-gray-200",
      },
    },
  },
);

const circleVariants = cva(
  "flex size-6 items-center justify-center rounded-full text-[10px] font-bold transition-all duration-300",
  {
    variants: {
      state: {
        done: "border border-emerald-500 bg-emerald-500 text-white",
        active: "border border-gray-950 bg-gray-950 text-white",
        pending: "border border-gray-300 bg-white text-gray-400",
      },
    },
  },
);

const labelVariants = cva(
  "mt-1.5 text-[10px] font-semibold whitespace-nowrap",
  {
    variants: {
      state: {
        active: "text-gray-900",
        done: "text-emerald-500",
        pending: "text-gray-400",
      },
    },
  },
);

interface HeaderProps {
  step: Step;
}

export function Header({ step }: HeaderProps) {
  if (step.type === "review") {
    return <ReviewHeader />;
  }
  if (step.edit) {
    return <EditHeader />;
  }
  return <FormHeader step={step.step} />;
}

function FormHeader({ step }: { step: number }) {
  return (
    <header className="shrink-0 border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-2xl px-8 py-5">
        <div className="mb-5 flex items-center justify-between">
          <Logo />
          <span className="text-xs font-medium text-gray-400">
            {step + 1} / {steps.length}
          </span>
        </div>
        <div className="flex items-start">
          {steps.map((label, i) => {
            const done = i < step;
            const active = i === step;
            const state = done ? "done" : active ? "active" : "pending";
            return (
              <Fragment key={label}>
                {i > 0 && <div className={connectorVariants({ state })} />}
                <div className="flex w-6 flex-col items-center">
                  <div className={circleVariants({ state })}>
                    {done ? (
                      <CheckIcon className="size-3" strokeWidth={3} />
                    ) : (
                      i + 1
                    )}
                  </div>
                  <span className={labelVariants({ state })}>{label}</span>
                </div>
              </Fragment>
            );
          })}
        </div>
      </div>
    </header>
  );
}

function EditHeader() {
  return (
    <header className="shrink-0 border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-2xl px-8 py-5">
        <Logo />
      </div>
    </header>
  );
}

function ReviewHeader() {
  return (
    <header className="shrink-0 border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-2xl px-8 py-5">
        <div className="mb-5">
          <Logo />
        </div>
        <div className="flex items-center gap-2">
          <div className="size-1.5 rounded-full bg-emerald-500" />
          <p className="text-sm font-semibold text-gray-700">
            Review your application
          </p>
        </div>
      </div>
    </header>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex size-7 items-center justify-center rounded-md bg-emerald-500">
        <BriefcaseIcon className="size-3.5 text-white" strokeWidth={2.5} />
      </div>
      <div>
        <p className="text-sm leading-none font-bold text-gray-950">
          Full-Stack Engineer
        </p>
        <p className="mt-0.5 text-xs font-medium text-gray-500">
          Formity · Remote · Full-time
        </p>
      </div>
    </div>
  );
}
