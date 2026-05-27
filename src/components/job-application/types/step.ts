export type Step = FormStep | ReviewStep;

export type FormStep = {
  type: "form";
  step: number;
  edit: boolean;
};

export type ReviewStep = {
  type: "review";
};
