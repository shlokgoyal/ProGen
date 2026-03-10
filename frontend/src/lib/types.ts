export type PromptCategory =
    | "AI_AGENT"
    | "CHATBOT"
    | "SUMMARIZATION"
    | "TRANSCRIPTION"
    | "CODING_ASSISTANT"
    | "MARKETING_CONTENT"
    | "DATA_EXTRACTION";

export type ExportFormat =
    | "markdown"
    | "json"
    | "yaml"
    | "python"
    | "typescript";
export type ProviderId = "openai" | "local";

export interface PromptVersion {
    id: string;
    versionNumber: number;
    compiledPrompt: string;
    roleDefinition: string;
    capabilityBoundaries: string;
    taskInstructions: string;
    processingRules: string;
    outputFormat: string;
    constraints: string;
    edgeCases: string;
    optimizerNotes?: string;
    createdAt: string;
}

export interface PromptRecord {
    id: string;
    title: string;
    category: PromptCategory;
    description?: string;
    versions: PromptVersion[];
    createdAt: string;
    updatedAt: string;
}

export interface PromptTemplate {
    id: string;
    name: string;
    category: PromptCategory;
    description?: string;
    content: string;
    createdAt: string;
    updatedAt: string;
}

export interface PromptScore {
    clarity: number;
    determinism: number;
    structure: number;
    hallucinationRisk: number;
    instructionHierarchy: number;
    overall: number;
    feedback?: Record<string, string>;
}

export interface CompareRunPayload {
    promptId: string;
    promptVersionId: string;
    userInput: string;
    models: Array<{ provider: ProviderId; model: string }>;
}
