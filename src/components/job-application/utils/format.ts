import * as constants from "../constants";

const mapExperiences = Object.fromEntries(
  constants.experiences.map(({ value, label }) => [value, label]),
);

const mapSkills = Object.fromEntries(
  constants.skills.map(({ value, label }) => [value, label]),
);

const mapStacks = Object.fromEntries(
  constants.stacks.map(({ value, label }) => [value, label]),
);

export function text(text: string): string {
  return text ? text : "Not provided";
}

export function role(role: string, company: string): string {
  return `${role} at ${company}`;
}

export function experience(experience: string): string {
  return mapExperiences[experience];
}

export function stack(stack: string): string {
  return mapStacks[stack];
}

export function skills(array: string[]): string {
  return array.map((skill) => mapSkills[skill]).join(", ");
}

export function resume(file: File | null): string {
  return file ? file.name : "Not attached";
}
