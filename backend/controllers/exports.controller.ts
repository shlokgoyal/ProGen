import { Request, Response } from "express";
import { z } from "zod";

import { generateExportArtifact } from "../services/export.service";
import { saveExportArtifact } from "../services/prompt.repository";
import { badRequest } from "../utils/http-error";
import { getWorkspaceId } from "../utils/workspace";

const exportSchema = z.object({
    title: z.string().min(3),
    promptVersionId: z.string().min(8),
    prompt: z.string().min(20),
    format: z.enum(["markdown", "json", "yaml", "python", "typescript"])
});

const toDbFormat = (
    format: "markdown" | "json" | "yaml" | "python" | "typescript"
) => {
    switch (format) {
        case "markdown":
            return "MARKDOWN" as const;
        case "json":
            return "JSON" as const;
        case "yaml":
            return "YAML" as const;
        case "python":
            return "PYTHON" as const;
        case "typescript":
            return "TYPESCRIPT" as const;
        default:
            return "JSON" as const;
    }
};

export const exportPromptController = async (
    req: Request,
    res: Response
): Promise<void> => {
    const workspaceSlug = getWorkspaceId(req);
    const parsed = exportSchema.safeParse(req.body);

    if (!parsed.success) {
        throw badRequest("Invalid export payload", parsed.error.flatten());
    }

    const artifact = generateExportArtifact(parsed.data);
    const persisted = await saveExportArtifact({
        workspaceSlug,
        promptVersionId: parsed.data.promptVersionId,
        filename: artifact.filename,
        content: artifact.content,
        format: toDbFormat(parsed.data.format)
    });

    res.status(200).json({
        artifact,
        exportId: persisted.id
    });
};
