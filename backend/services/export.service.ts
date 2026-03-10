import yaml from "js-yaml";
import { z } from "zod";

import { badRequest } from "../utils/http-error";

export const exportInputSchema = z.object({
    title: z.string().min(3),
    prompt: z.string().min(20),
    format: z.enum(["markdown", "json", "yaml", "python", "typescript"])
});

export interface ExportArtifact {
    filename: string;
    content: string;
    mimeType: string;
}

export const generateExportArtifact = (
    input: z.infer<typeof exportInputSchema>
): ExportArtifact => {
    const parsed = exportInputSchema.safeParse(input);
    if (!parsed.success) {
        throw badRequest("Invalid export payload", parsed.error.flatten());
    }

    const value = parsed.data;
    const slug = value.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

    switch (value.format) {
        case "markdown":
            return {
                filename: `${slug}.md`,
                mimeType: "text/markdown",
                content: `# ${value.title}\n\n## System Prompt\n\n${value.prompt}`
            };
        case "json":
            return {
                filename: `${slug}.json`,
                mimeType: "application/json",
                content: JSON.stringify(
                    { title: value.title, systemPrompt: value.prompt },
                    null,
                    2
                )
            };
        case "yaml":
            return {
                filename: `${slug}.yaml`,
                mimeType: "application/yaml",
                content: yaml.dump({
                    title: value.title,
                    systemPrompt: value.prompt
                })
            };
        case "python":
            return {
                filename: `${slug}.py`,
                mimeType: "text/x-python",
                content: `SYSTEM_PROMPT = ${JSON.stringify(value.prompt)}\n\nif __name__ == "__main__":\n    print(SYSTEM_PROMPT)`
            };
        case "typescript":
            return {
                filename: `${slug}.ts`,
                mimeType: "text/typescript",
                content: `export const SYSTEM_PROMPT = ${JSON.stringify(value.prompt)} as const;\n`
            };
        default:
            throw badRequest("Unsupported export format");
    }
};
