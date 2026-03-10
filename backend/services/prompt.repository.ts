import { PromptCategory, Prisma } from "@prisma/client";

import { prisma } from "../lib/prisma";
import { notFound } from "../utils/http-error";

const ensureWorkspace = async (workspaceId: string) => {
    const existing = await prisma.workspace.findUnique({
        where: { slug: workspaceId }
    });

    if (existing) {
        return existing;
    }

    return prisma.workspace.create({
        data: {
            name: workspaceId,
            slug: workspaceId
        }
    });
};

export const listPrompts = async (workspaceSlug: string) => {
    const workspace = await ensureWorkspace(workspaceSlug);
    return prisma.prompt.findMany({
        where: { workspaceId: workspace.id },
        include: {
            versions: {
                orderBy: { versionNumber: "desc" },
                take: 1
            }
        },
        orderBy: { updatedAt: "desc" }
    });
};

export const getPromptById = async (
    workspaceSlug: string,
    promptId: string
) => {
    const workspace = await ensureWorkspace(workspaceSlug);
    const prompt = await prisma.prompt.findFirst({
        where: {
            id: promptId,
            workspaceId: workspace.id
        },
        include: {
            versions: {
                orderBy: { versionNumber: "desc" }
            }
        }
    });

    if (!prompt) {
        throw notFound("Prompt not found");
    }

    return prompt;
};

export interface CreatePromptInput {
    workspaceSlug: string;
    title: string;
    category: PromptCategory;
    description?: string;
    version: {
        roleDefinition: string;
        capabilityBoundaries: string;
        taskInstructions: string;
        processingRules: string;
        outputFormat: string;
        constraints: string;
        edgeCases: string;
        compiledPrompt: string;
        optimizerNotes?: string;
    };
}

export const createPrompt = async (input: CreatePromptInput) => {
    const workspace = await ensureWorkspace(input.workspaceSlug);
    return prisma.prompt.create({
        data: {
            workspaceId: workspace.id,
            title: input.title,
            category: input.category,
            description: input.description,
            versions: {
                create: {
                    ...input.version,
                    versionNumber: 1
                }
            }
        },
        include: {
            versions: true
        }
    });
};

export const createPromptVersion = async (
    workspaceSlug: string,
    promptId: string,
    versionData: Omit<
        Prisma.PromptVersionUncheckedCreateInput,
        "promptId" | "versionNumber"
    >
) => {
    const prompt = await getPromptById(workspaceSlug, promptId);
    const nextVersion = (prompt.versions[0]?.versionNumber ?? 0) + 1;

    return prisma.promptVersion.create({
        data: {
            ...versionData,
            promptId,
            versionNumber: nextVersion
        }
    });
};

export const listTemplates = async (workspaceSlug: string) => {
    const workspace = await ensureWorkspace(workspaceSlug);
    return prisma.template.findMany({
        where: { workspaceId: workspace.id },
        orderBy: [{ category: "asc" }, { createdAt: "desc" }]
    });
};

export const seedTemplates = async (
    workspaceSlug: string,
    templates: Array<{
        name: string;
        category: PromptCategory;
        description: string;
        content: string;
    }>
) => {
    const workspace = await ensureWorkspace(workspaceSlug);

    const existing = await prisma.template.count({
        where: { workspaceId: workspace.id }
    });

    if (existing > 0) {
        return listTemplates(workspaceSlug);
    }

    await prisma.template.createMany({
        data: templates.map((template) => ({
            ...template,
            workspaceId: workspace.id
        }))
    });

    return listTemplates(workspaceSlug);
};

export const saveExportArtifact = async (input: {
    workspaceSlug: string;
    promptVersionId: string;
    filename: string;
    content: string;
    format: "MARKDOWN" | "JSON" | "YAML" | "PYTHON" | "TYPESCRIPT";
}) => {
    const workspace = await ensureWorkspace(input.workspaceSlug);

    return prisma.exportArtifact.create({
        data: {
            workspaceId: workspace.id,
            promptVersionId: input.promptVersionId,
            filename: input.filename,
            content: input.content,
            format: input.format
        }
    });
};

export const saveScore = async (input: {
    promptVersionId: string;
    clarity: number;
    determinism: number;
    structure: number;
    hallucinationRisk: number;
    instructionHierarchy: number;
    overall: number;
    feedback: Record<string, string>;
}) => {
    return prisma.score.create({
        data: {
            promptVersionId: input.promptVersionId,
            clarity: input.clarity,
            determinism: input.determinism,
            structure: input.structure,
            hallucinationRisk: input.hallucinationRisk,
            instructionHierarchy: input.instructionHierarchy,
            overall: input.overall,
            feedback: input.feedback
        }
    });
};

export const saveRun = async (input: {
    workspaceSlug: string;
    promptId: string;
    promptVersionId: string;
    inputPayload: Record<string, unknown>;
    results: Array<{
        provider: "OPENAI" | "LOCAL";
        model: string;
        output: string;
        latencyMs: number;
        tokenUsage?: number;
        estimatedCost?: number;
    }>;
}) => {
    const workspace = await ensureWorkspace(input.workspaceSlug);

    return prisma.run.create({
        data: {
            workspaceId: workspace.id,
            promptId: input.promptId,
            promptVersionId: input.promptVersionId,
            status: "SUCCEEDED",
            startedAt: new Date(),
            completedAt: new Date(),
            inputPayload: input.inputPayload as Prisma.InputJsonValue,
            results: {
                create: input.results
            }
        },
        include: {
            results: true
        }
    });
};
