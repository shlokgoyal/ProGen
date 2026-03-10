import { Request, Response } from "express";
import { z } from "zod";

import { runModel } from "../services/model-adapter.service";
import { getPromptById, saveRun } from "../services/prompt.repository";
import { badRequest } from "../utils/http-error";
import { getWorkspaceId } from "../utils/workspace";

const compareSchema = z.object({
    promptId: z.string().min(8),
    promptVersionId: z.string().min(8),
    userInput: z.string().min(3),
    models: z
        .array(
            z.object({
                provider: z.enum(["openai", "local"]),
                model: z.string().min(2)
            })
        )
        .min(1)
});

export const compareRunController = async (
    req: Request,
    res: Response
): Promise<void> => {
    const workspaceSlug = getWorkspaceId(req);
    const parsed = compareSchema.safeParse(req.body);

    if (!parsed.success) {
        throw badRequest("Invalid compare payload", parsed.error.flatten());
    }

    const prompt = await getPromptById(workspaceSlug, parsed.data.promptId);
    const version = prompt.versions.find(
        (item) => item.id === parsed.data.promptVersionId
    );

    if (!version) {
        throw badRequest("Prompt version does not belong to selected prompt");
    }

    const results = await Promise.all(
        parsed.data.models.map((model) =>
            runModel({
                provider: model.provider,
                model: model.model,
                systemPrompt: version.compiledPrompt,
                userInput: parsed.data.userInput
            })
        )
    );

    const persistedRun = await saveRun({
        workspaceSlug,
        promptId: parsed.data.promptId,
        promptVersionId: parsed.data.promptVersionId,
        inputPayload: {
            userInput: parsed.data.userInput,
            models: parsed.data.models
        },
        results: results.map((result) => ({
            provider: result.provider === "openai" ? "OPENAI" : "LOCAL",
            model: result.model,
            output: result.output,
            latencyMs: result.latencyMs,
            tokenUsage: result.tokenUsage,
            estimatedCost: undefined
        }))
    });

    res.status(200).json({
        runId: persistedRun.id,
        results
    });
};
