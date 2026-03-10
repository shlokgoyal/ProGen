import { z } from "zod";

import { badRequest } from "../utils/http-error";

export const compilePromptInputSchema = z.object({
    role: z.string().min(5),
    task: z.string().min(10),
    constraints: z.array(z.string().min(2)).min(1),
    outputFormat: z.string().min(5),
    examples: z.array(z.string().min(3)).default([]),
    edgeCases: z.array(z.string().min(3)).default([])
});

export type CompilePromptInput = z.infer<typeof compilePromptInputSchema>;

export interface CompiledPrompt {
    roleDefinition: string;
    capabilityBoundaries: string;
    taskInstructions: string;
    processingRules: string;
    outputFormat: string;
    constraints: string;
    edgeCases: string;
    compiledPrompt: string;
}

const toBulletLines = (items: string[]): string =>
    items.map((item) => `- ${item}`).join("\n");

export const compilePrompt = (input: CompilePromptInput): CompiledPrompt => {
    const parsed = compilePromptInputSchema.safeParse(input);
    if (!parsed.success) {
        throw badRequest(
            "Invalid compile prompt payload",
            parsed.error.flatten()
        );
    }

    const value = parsed.data;

    const roleDefinition = `You are ${value.role}.`;
    const capabilityBoundaries = [
        "Follow only explicit instructions in this prompt.",
        "Do not invent external facts when evidence is missing.",
        "State uncertainty directly and request clarifications when needed."
    ].join("\n");

    const taskInstructions = [
        value.task,
        "Break complex tasks into explicit reasoning steps before final output.",
        "Resolve conflicts by prioritizing constraints over style preferences."
    ].join("\n");

    const processingRules = [
        "Normalize ambiguous input and list assumptions before answering.",
        "Keep outputs deterministic: no random alternatives unless requested.",
        "When input is incomplete, return missing fields checklist."
    ].join("\n");

    const outputFormat = value.outputFormat;
    const constraints = toBulletLines(value.constraints);
    const edgeCases = value.edgeCases.length
        ? toBulletLines(value.edgeCases)
        : "- Handle invalid or missing user input gracefully.";
    const examples = value.examples.length
        ? toBulletLines(value.examples)
        : "- No explicit examples provided.";

    const compiledPrompt = [
        "1. Role Definition",
        roleDefinition,
        "",
        "2. Capability Boundaries",
        capabilityBoundaries,
        "",
        "3. Task Instructions",
        taskInstructions,
        "",
        "4. Processing Rules",
        processingRules,
        "",
        "5. Output Format",
        outputFormat,
        "",
        "6. Constraints",
        constraints,
        "",
        "7. Edge Cases",
        edgeCases,
        "",
        "Examples",
        examples
    ].join("\n");

    return {
        roleDefinition,
        capabilityBoundaries,
        taskInstructions,
        processingRules,
        outputFormat,
        constraints,
        edgeCases,
        compiledPrompt
    };
};
