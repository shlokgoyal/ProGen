export const promptSections = [
    "Role Definition",
    "Capability Boundaries",
    "Task Instructions",
    "Processing Rules",
    "Output Format",
    "Constraints",
    "Edge Cases"
] as const;

export type PromptSectionName = (typeof promptSections)[number];
