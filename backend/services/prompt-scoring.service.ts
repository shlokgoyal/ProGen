import { z } from "zod";

import { badRequest } from "../utils/http-error";

export const scorePromptInputSchema = z.object({
    prompt: z.string().min(20)
});

export interface PromptScoreResult {
    clarity: number;
    determinism: number;
    structure: number;
    hallucinationRisk: number;
    instructionHierarchy: number;
    overall: number;
    feedback: Record<string, string>;
}

const clamp = (value: number): number => Math.max(0, Math.min(100, value));

export const scorePrompt = (
    input: z.infer<typeof scorePromptInputSchema>
): PromptScoreResult => {
    const parsed = scorePromptInputSchema.safeParse(input);
    if (!parsed.success) {
        throw badRequest("Invalid scoring payload", parsed.error.flatten());
    }

    const prompt = parsed.data.prompt;
    const lineCount = prompt.split("\n").filter(Boolean).length;

    const hasStructuredSections = [
        "Role Definition",
        "Capability Boundaries",
        "Task Instructions",
        "Processing Rules",
        "Output Format",
        "Constraints",
        "Edge Cases"
    ].filter((section) => prompt.includes(section)).length;

    const clarity = clamp(
        45 + Math.min(lineCount, 35) + (prompt.includes("Examples") ? 10 : 0)
    );
    const determinism = clamp(
        35 +
            (prompt.includes("strict") ? 15 : 0) +
            (prompt.includes("JSON") ? 20 : 0)
    );
    const structure = clamp(20 + hasStructuredSections * 10);
    const hallucinationRisk = clamp(
        100 -
            (prompt.includes("Do not invent") ? 35 : 0) -
            (prompt.includes("uncertainty") ? 20 : 0)
    );
    const instructionHierarchy = clamp(
        30 +
            (prompt.toLowerCase().includes("instruction hierarchy") ? 40 : 0) +
            (prompt.includes("Constraints") ? 20 : 0)
    );

    const overall = Math.round(
        (clarity +
            determinism +
            structure +
            (100 - hallucinationRisk) +
            instructionHierarchy) /
            5
    );

    return {
        clarity,
        determinism,
        structure,
        hallucinationRisk,
        instructionHierarchy,
        overall,
        feedback: {
            clarity:
                clarity > 75
                    ? "Prompt is explicit and easy to parse."
                    : "Add clearer task framing and examples.",
            determinism:
                determinism > 75
                    ? "Output behavior is deterministic."
                    : "Specify strict output schema and conflict rules.",
            structure:
                structure > 75
                    ? "Framework sections are well covered."
                    : "Cover all seven framework sections.",
            hallucinationRisk:
                hallucinationRisk < 40
                    ? "Risk is contained by explicit evidence constraints."
                    : "Add stronger anti-hallucination boundaries and fallback responses.",
            instructionHierarchy:
                instructionHierarchy > 75
                    ? "Instruction priority is defined and enforceable."
                    : "Explicitly define system/developer/user priority and conflict handling."
        }
    };
};
