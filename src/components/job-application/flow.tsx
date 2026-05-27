import type { UnionToIntersection } from "type-fest";
import type { Flow, s } from "@formity/react";
import type { FormStatus } from "./types/status";
import type { Step } from "./types/step";

import { MailIcon, PhoneIcon, MapPinIcon, LinkIcon } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Form } from "./components/form";
import { Review } from "./components/review";

import * as constants from "./constants";
import * as format from "./utils/format";

type Values = UnionToIntersection<Fields[keyof Fields]>;

type Fields = {
  personal: {
    name: string;
    email: string;
    phone: string;
    location: string;
  };
  experience: {
    role: string;
    company: string;
    experience: string;
    linkedin: string;
  };
  skills: {
    skills: string[];
    stack: string;
  };
  coverLetter: {
    coverLetter: string;
    resume: File | null;
  };
};

export type Schema = {
  render: {
    step: Step;
    form: React.ReactNode;
  };
  struct: [
    s.Jump<s.Form<Fields["personal"]>>,
    s.Jump<s.Form<Fields["experience"]>>,
    s.Jump<s.Form<Fields["skills"]>>,
    s.Jump<s.Form<Fields["coverLetter"]>>,
    s.Variables<{ edit: boolean }>,
    s.Jump<s.Form<Record<never, never>>>,
    s.Return<Values>,
  ];
  inputs: Values & { edit: boolean };
  params: {
    status: FormStatus;
  };
};

export const flow: Flow<Schema> = [
  {
    jump: {
      id: "personal",
      at: {
        form: {
          fields: (values) => ({
            name: [values.name, []],
            email: [values.email, []],
            phone: [values.phone, []],
            location: [values.location, []],
          }),
          render: ({ fields, values, onNext, onJump }) => ({
            step: {
              type: "form",
              step: 0,
              edit: values.edit,
            },
            form: (
              <Form
                key="personal"
                defaultValues={fields}
                resolver={zodResolver(
                  z.object({
                    name: z.string().nonempty("Please enter your full name"),
                    email: z.email("Please enter a valid email address"),
                    phone: z
                      .string()
                      .refine(
                        (val) =>
                          val === "" || /^\+?[\d\s\-\(\)\.]{7,20}$/.test(val),
                        "Please enter a valid phone number",
                      ),
                    location: z.string(),
                  }),
                )}
                heading="Personal information"
                message="Let's start with the basics. Fields marked * are required."
                content={[
                  {
                    type: "input",
                    name: "name",
                    label: "Full name",
                    placeholder: "Jane Smith",
                    required: true,
                  },
                  {
                    type: "input",
                    name: "email",
                    label: "Email address",
                    start: <MailIcon />,
                    placeholder: "jane@company.com",
                    required: true,
                  },
                  {
                    type: "columns",
                    columns: [
                      {
                        type: "input",
                        name: "phone",
                        label: "Phone number",
                        start: <PhoneIcon />,
                        placeholder: "+1 555 000 0000",
                      },
                      {
                        type: "input",
                        name: "location",
                        label: "Location",
                        start: <MapPinIcon />,
                        placeholder: "New York, USA",
                      },
                    ],
                  },
                ]}
                buttons={{
                  back: null,
                  next: "Continue",
                  edit: "Save & review",
                }}
                onNext={onNext}
                onJump={onJump}
                prevId={null}
                edit={values.edit}
              />
            ),
          }),
        },
      },
    },
  },
  {
    jump: {
      id: "experience",
      at: {
        form: {
          fields: (values) => ({
            role: [values.role, []],
            company: [values.company, []],
            experience: [values.experience, []],
            linkedin: [values.linkedin, []],
          }),
          render: ({ fields, values, onNext, onJump }) => ({
            step: {
              type: "form",
              step: 1,
              edit: values.edit,
            },
            form: (
              <Form
                key="experience"
                defaultValues={fields}
                resolver={zodResolver(
                  z.object({
                    role: z.string().nonempty("Please enter your job title"),
                    company: z.string(),
                    experience: z
                      .string()
                      .nonempty("Please select your years of experience"),
                    linkedin: z
                      .string()
                      .refine(
                        (val) =>
                          val === "" ||
                          /^(https?:\/\/)?(www\.)?linkedin\.com\/in\/[\w\-]+\/?$/.test(
                            val,
                          ),
                        "Please enter a valid LinkedIn profile URL",
                      ),
                  }),
                )}
                heading="Work experience"
                message="Tell us about your professional background."
                content={[
                  {
                    type: "columns",
                    columns: [
                      {
                        type: "input",
                        name: "role",
                        label: "Current / last job title",
                        placeholder: "Product Designer",
                        required: true,
                      },
                      {
                        type: "input",
                        name: "company",
                        label: "Company",
                        placeholder: "Acme Corp",
                      },
                    ],
                  },
                  {
                    type: "cardChoice",
                    name: "experience",
                    label: "Total years of experience",
                    options: constants.experiences,
                    required: true,
                  },
                  {
                    type: "input",
                    name: "linkedin",
                    label: "LinkedIn profile",
                    start: <LinkIcon />,
                    placeholder: "linkedin.com/in/janesmith",
                  },
                ]}
                buttons={{
                  back: "Back",
                  next: "Continue",
                  edit: "Save & review",
                }}
                onNext={onNext}
                onJump={onJump}
                prevId="personal"
                edit={values.edit}
              />
            ),
          }),
        },
      },
    },
  },
  {
    jump: {
      id: "skills",
      at: {
        form: {
          fields: (values) => ({
            skills: [values.skills, []],
            stack: [values.stack, []],
          }),
          render: ({ fields, values, onNext, onJump }) => ({
            step: {
              type: "form",
              step: 2,
              edit: values.edit,
            },
            form: (
              <Form
                key="skills"
                defaultValues={fields}
                resolver={zodResolver(
                  z.object({
                    skills: z
                      .array(z.string())
                      .nonempty("Please select at least one skill"),
                    stack: z
                      .string()
                      .nonempty("Please select your preferred stack"),
                  }),
                )}
                heading="Skills & expertise"
                message="Select your key skills and your preferred stack."
                content={[
                  {
                    type: "pillChoice",
                    name: "skills",
                    label: "Skills",
                    options: constants.skills,
                    required: true,
                  },
                  {
                    type: "cardChoice",
                    name: "stack",
                    label: "Preferred stack",
                    options: constants.stacks,
                    required: true,
                  },
                ]}
                buttons={{
                  back: "Back",
                  next: "Continue",
                  edit: "Save & review",
                }}
                onNext={onNext}
                onJump={onJump}
                prevId="experience"
                edit={values.edit}
              />
            ),
          }),
        },
      },
    },
  },
  {
    jump: {
      id: "coverLetter",
      at: {
        form: {
          fields: (values) => ({
            coverLetter: [values.coverLetter, []],
            resume: [values.resume, []],
          }),
          render: ({ fields, values, onNext, onJump }) => ({
            step: {
              type: "form",
              step: 3,
              edit: values.edit,
            },
            form: (
              <Form
                key="coverLetter"
                defaultValues={fields}
                resolver={zodResolver(
                  z.object({
                    coverLetter: z
                      .string()
                      .nonempty("Please write a cover letter")
                      .min(50, "Cover letter must be at least 50 characters"),
                    resume: z.file().nullable(),
                  }),
                )}
                heading="Cover letter & resume"
                message="Tell us why you're a great fit, and attach your resume."
                content={[
                  {
                    type: "textarea",
                    name: "coverLetter",
                    label: "Cover letter",
                    placeholder: "What draws you to this role?",
                    required: true,
                  },
                  {
                    type: "uploadFile",
                    name: "resume",
                    label: "Resume / CV",
                  },
                ]}
                buttons={{
                  back: "Back",
                  next: "Continue",
                  edit: "Save & review",
                }}
                onNext={onNext}
                onJump={onJump}
                prevId="skills"
                edit={values.edit}
              />
            ),
          }),
        },
      },
    },
  },
  {
    variables: () => ({
      edit: true,
    }),
  },
  {
    jump: {
      id: "review",
      at: {
        form: {
          fields: () => ({}),
          render: ({ values, params, onNext, onJump }) => ({
            step: {
              type: "review",
            },
            form: (
              <Review
                key="review"
                heading="Review your application"
                message="Check everything looks right before submitting."
                content={[
                  {
                    text: "Personal information",
                    edit: "personal",
                    rows: [
                      { label: "Name", value: format.text(values.name) },
                      { label: "Email", value: format.text(values.email) },
                      { label: "Phone", value: format.text(values.phone) },
                      {
                        label: "Location",
                        value: format.text(values.location),
                      },
                    ],
                  },
                  {
                    text: "Work experience",
                    edit: "experience",
                    rows: [
                      {
                        label: "Role",
                        value: format.role(values.role, values.company),
                      },
                      {
                        label: "Experience",
                        value: format.experience(values.experience),
                      },
                      {
                        label: "LinkedIn",
                        value: format.text(values.linkedin),
                      },
                    ],
                  },
                  {
                    text: "Skills & expertise",
                    edit: "skills",
                    rows: [
                      { label: "Stack", value: format.stack(values.stack) },
                      { label: "Skills", value: format.skills(values.skills) },
                    ],
                  },
                  {
                    text: "Cover letter & resume",
                    edit: "coverLetter",
                    rows: [
                      {
                        label: "Cover letter",
                        value: format.text(values.coverLetter),
                      },
                      { label: "Resume", value: format.resume(values.resume) },
                    ],
                  },
                ]}
                button="Submit application"
                onNext={onNext}
                onJump={onJump}
                status={params.status}
              />
            ),
          }),
        },
      },
    },
  },
  {
    return: (values) => ({
      name: values.name,
      email: values.email,
      phone: values.phone,
      location: values.location,
      role: values.role,
      company: values.company,
      experience: values.experience,
      linkedin: values.linkedin,
      skills: values.skills,
      stack: values.stack,
      coverLetter: values.coverLetter,
      resume: values.resume,
    }),
  },
];

export const inputs: Schema["inputs"] = {
  name: "",
  email: "",
  phone: "",
  location: "",
  role: "",
  company: "",
  experience: "",
  linkedin: "",
  skills: [],
  stack: "",
  coverLetter: "",
  resume: null,
  edit: false,
};
