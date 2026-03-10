import type {
    CompareRunPayload,
    ExportFormat,
    PromptRecord,
    PromptScore,
    PromptTemplate
} from "./types";

import { appConfig } from "./config";

const request = async <T>(path: string, init?: RequestInit): Promise<T> => {
    const response = await fetch(`${appConfig.backendBaseUrl}${path}`, {
        ...init,
        headers: {
            "Content-Type": "application/json",
            "x-workspace-id": appConfig.workspaceId,
            ...(init?.headers ?? {})
        },
        cache: "no-store"
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(text || `Request failed: ${response.status}`);
    }

    return (await response.json()) as T;
};

export const api = {
    getPrompts: () => request<PromptRecord[]>("/prompts"),
    getPrompt: (promptId: string) =>
        request<PromptRecord>(`/prompts/${promptId}`),
    createPrompt: (payload: Record<string, unknown>) =>
        request<PromptRecord>("/prompts", {
            method: "POST",
            body: JSON.stringify(payload)
        }),
    compilePrompt: (payload: Record<string, unknown>) =>
        request<Record<string, unknown>>("/prompts/compile", {
            method: "POST",
            body: JSON.stringify(payload)
        }),
    optimizePrompt: (
        promptId: string,
        payload: { prompt: string; objective?: string }
    ) =>
        request<Record<string, unknown>>(`/prompts/${promptId}/optimize`, {
            method: "POST",
            body: JSON.stringify(payload)
        }),
    scorePrompt: (payload: { promptVersionId: string; prompt: string }) =>
        request<{ score: PromptScore; persistedScoreId: string }>(
            "/prompts/score",
            {
                method: "POST",
                body: JSON.stringify(payload)
            }
        ),
    getTemplates: () => request<PromptTemplate[]>("/templates"),
    seedTemplates: () =>
        request<PromptTemplate[]>("/templates/seed", { method: "POST" }),
    compareRun: (payload: CompareRunPayload) =>
        request<Record<string, unknown>>("/playground/compare", {
            method: "POST",
            body: JSON.stringify(payload)
        }),
    exportPrompt: (payload: {
        title: string;
        promptVersionId: string;
        prompt: string;
        format: ExportFormat;
    }) =>
        request<Record<string, unknown>>("/exports", {
            method: "POST",
            body: JSON.stringify(payload)
        })
};
