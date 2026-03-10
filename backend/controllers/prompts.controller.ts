import { PromptCategory } from "@prisma/client";
import { Request, Response } from "express";
import { z } from "zod";

import { compilePrompt } from "../services/prompt-compiler.service";
import { optimizePrompt } from "../services/prompt-optimizer.service";
import {
    createPrompt,
    createPromptVersion,
    getPromptById,
    listPrompts,
    saveScore
} from "../services/prompt.repository";
import { scorePrompt } from "../services/prompt-scoring.service";
import { badRequest } from "../utils/http-error";
import { getWorkspaceId } from "../utils/workspace";

const createPromptSchema = z.object({
    title: z.string().min(3),
    category: z.nativeEnum(PromptCategory),
    description: z.string().optional(),
    role: z.string().min(5),
    task: z.string().min(10),
    constraints: z.array(z.string()).min(1),
    outputFormat: z.string().min(5),
    examples: z.array(z.string()).default([]),
    edgeCases: z.array(z.string()).default([])
});

const compileSchema = z.object({
    role: z.string().min(5),
    task: z.string().min(10),
    constraints: z.array(z.string()).min(1),
    outputFormat: z.string().min(5),
    examples: z.array(z.string()).default([]),
    edgeCases: z.array(z.string()).default([])
});

const optimizeSchema = z.object({
    prompt: z.string().min(20),
    objective: z.string().min(5).optional()
});

const scoreSchema = z.object({
    promptVersionId: z.string().min(8),
    prompt: z.string().min(20)
});

export const compilePromptController = async (
    req: Request,
    res: Response
): Promise<void> => {
    const parsed = compileSchema.safeParse(req.body);
    if (!parsed.success) {
        throw badRequest("Invalid compile payload", parsed.error.flatten());
    }

    const compiled = compilePrompt(parsed.data);
    res.status(200).json(compiled);
};

export const createPromptController = async (
    req: Request,
    res: Response
): Promise<void> => {
    const workspaceSlug = getWorkspaceId(req);
    const parsed = createPromptSchema.safeParse(req.body);

    if (!parsed.success) {
        throw badRequest("Invalid prompt payload", parsed.error.flatten());
    }

    const compiled = compilePrompt(parsed.data);

    const prompt = await createPrompt({
        workspaceSlug,
        title: parsed.data.title,
        category: parsed.data.category,
        description: parsed.data.description,
        version: compiled
    });

    res.status(201).json(prompt);
};

export const listPromptsController = async (
    req: Request,
    res: Response
): Promise<void> => {
    const workspaceSlug = getWorkspaceId(req);
    const prompts = await listPrompts(workspaceSlug);
    res.status(200).json(prompts);
};

export const getPromptController = async (
    req: Request,
    res: Response
): Promise<void> => {
    const workspaceSlug = getWorkspaceId(req);
    const promptId = String(req.params.promptId);
    const prompt = await getPromptById(workspaceSlug, promptId);
    res.status(200).json(prompt);
};

export const optimizePromptController = async (
    req: Request,
    res: Response
): Promise<void> => {
    const workspaceSlug = getWorkspaceId(req);
    const promptId = String(req.params.promptId);
    const parsed = optimizeSchema.safeParse(req.body);

    if (!parsed.success) {
        throw badRequest("Invalid optimizer payload", parsed.error.flatten());
    }

    const optimized = optimizePrompt({
        prompt: parsed.data.prompt,
        objective:
            parsed.data.objective ?? "Improve determinism and reliability"
    });

    const latestPrompt = await getPromptById(workspaceSlug, promptId);
    const latestVersion = latestPrompt.versions[0];
    const newVersion = await createPromptVersion(workspaceSlug, promptId, {
        roleDefinition:
            latestVersion?.roleDefinition ?? "Optimized role definition",
        capabilityBoundaries:
            latestVersion?.capabilityBoundaries ??
            "Follow explicit user and system constraints.",
        taskInstructions:
            latestVersion?.taskInstructions ??
            "Complete requested task with deterministic output.",
        processingRules:
            latestVersion?.processingRules ??
            "Use explicit steps and fallback behavior.",
        outputFormat: latestVersion?.outputFormat ?? "Return valid JSON.",
        constraints:
            latestVersion?.constraints ?? "- Do not fabricate information.",
        edgeCases:
            latestVersion?.edgeCases ?? "- Handle missing fields gracefully.",
        compiledPrompt: optimized.optimizedPrompt,
        optimizerNotes: optimized.changes.join(" ")
    });

    res.status(200).json({
        optimized,
        version: newVersion
    });
};

export const scorePromptController = async (
    req: Request,
    res: Response
): Promise<void> => {
    const parsed = scoreSchema.safeParse(req.body);
    if (!parsed.success) {
        throw badRequest("Invalid score payload", parsed.error.flatten());
    }

    const score = scorePrompt({ prompt: parsed.data.prompt });
    const persisted = await saveScore({
        promptVersionId: parsed.data.promptVersionId,
        ...score
    });

    res.status(200).json({
        score,
        persistedScoreId: persisted.id
    });
};
