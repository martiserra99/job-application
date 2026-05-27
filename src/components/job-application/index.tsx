"use client";

import type { OnReturn } from "@formity/react";
import type { Status, FormStatus } from "./types/status";

import { useState, useCallback } from "react";
import { useFormity } from "@formity/react";

import { Header } from "./components/header";
import { Done } from "./components/done";

import { flow, inputs, type Schema } from "./flow";

export function JobApplication() {
  const [status, setStatus] = useState<Status>({
    type: "form",
    submitting: false,
  });

  const onReturn = useCallback<OnReturn<Schema>>(async (output) => {
    setStatus({ type: "form", submitting: true });

    // Show output in the console
    console.log(output);

    // Simulate a network request
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setStatus({ type: "done" });
  }, []);

  if (status.type === "done") {
    return (
      <Done
        onStartOver={() => setStatus({ type: "form", submitting: false })}
      />
    );
  }

  return <Form status={status} onReturn={onReturn} />;
}

interface FormProps {
  status: FormStatus;
  onReturn: OnReturn<Schema>;
}

function Form({ status, onReturn }: FormProps) {
  const { step, form } = useFormity({
    flow,
    inputs,
    params: { status },
    history: false,
    onReturn,
  });
  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-white">
      <Header step={step} />
      {form}
    </div>
  );
}
