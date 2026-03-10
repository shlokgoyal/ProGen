import OpenAI from "openai";

import { env } from "../utils/env";
import { badRequest } from "../utils/http-error";

export type ProviderId = "openai" | "local";

export interface ModelRunRequest {
    provider: ProviderId;
    model: string;
    systemPrompt: string;
    userInput: string;
}

export interface ModelRunResult {
    provider: ProviderId;
    model: string;
    output: string;
    latencyMs: number;
    tokenUsage?: number;
}

const openai = env.OPENAI_API_KEY
    ? new OpenAI({ apiKey: env.OPENAI_API_KEY })
    : null;

export const runModel = async (
    request: ModelRunRequest
): Promise<ModelRunResult> => {
    const startedAt = Date.now();

    if (request.provider === "local") {
        const output = [
            "LOCAL_MODEL_OUTPUT",
            "Summary:",
            request.userInput.slice(0, 260),
            "",
            "System Prompt Signal:",
            request.systemPrompt.slice(0, 240)
        ].join("\n");

        return {
            provider: "local",
            model: request.model,
            output,
            latencyMs: Date.now() - startedAt,
            tokenUsage: undefined
        };
    }

    if (!openai) {
        throw badRequest("OPENAI_API_KEY is required to run OpenAI provider");
    }

    const response = await openai.responses.create({
        model: request.model || env.OPENAI_DEFAULT_MODEL,
        input: [
            {
                role: "system",
                content: request.systemPrompt
            },
            {
                role: "user",
                content: request.userInput
            }
        ],
        temperature: 0.2
    });

    const text = response.output_text || "";

    return {
        provider: "openai",
        model: request.model || env.OPENAI_DEFAULT_MODEL,
        output: text,
        latencyMs: Date.now() - startedAt,
        tokenUsage: response.usage?.total_tokens
    };
};
