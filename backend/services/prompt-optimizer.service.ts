import { z } from "zod";

import { badRequest } from "../utils/http-error";

export const optimizePromptInputSchema = z.object({
    prompt: z.string().min(20),
    objective: z.string().min(5).default("Improve determinism and structure")
});

export interface OptimizedPrompt {
    optimizedPrompt: string;
    changes: string[];
}

export const optimizePrompt = (
    payload: z.infer<typeof optimizePromptInputSchema>
): OptimizedPrompt => {
    const parsed = optimizePromptInputSchema.safeParse(payload);
    if (!parsed.success) {
        throw badRequest(
            "Invalid optimization payload",
            parsed.error.flatten()
        );
    }

    const original = parsed.data.prompt;
    const objective = parsed.data.objective;

    const changes: string[] = [];
    let next = original;

    if (!next.includes("Output Format")) {
        next +=
            "\n\nOutput Format\n- Return a strictly valid JSON object matching the schema.";
        changes.push(
            "Added explicit output format section for deterministic structure."
        );
    }

    if (!next.includes("Constraints")) {
        next +=
            "\n\nConstraints\n- Follow instruction hierarchy: system > developer > user.";
        changes.push("Added constraints section with instruction hierarchy.");
    }

    if (!next.toLowerCase().includes("if input is missing")) {
        next +=
            "\n- If input is missing required fields, return a concise missing-fields checklist.";
        changes.push("Added missing-input fallback behavior.");
    }

    next = `${next}\n\nOptimization Objective\n- ${objective}`;
    changes.push("Attached optimization objective for run traceability.");

    return {
        optimizedPrompt: next,
        changes
    };
};
