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

export interface PromptSection {
    title:
        | "Role Definition"
        | "Capability Boundaries"
        | "Task Instructions"
        | "Processing Rules"
        | "Output Format"
        | "Constraints"
        | "Edge Cases";
    content: string;
}

export interface PromptVersion {
    id: string;
    versionNumber: number;
    roleDefinition: string;
    capabilityBoundaries: string;
    taskInstructions: string;
    processingRules: string;
    outputFormat: string;
    constraints: string;
    edgeCases: string;
    compiledPrompt: string;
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

export interface CompilePromptPayload {
    role: string;
    task: string;
    constraints: string[];
    outputFormat: string;
    examples: string[];
    edgeCases: string[];
}

export interface CompareRunModel {
    provider: ProviderId;
    model: string;
}

export interface CompareRunPayload {
    promptId: string;
    promptVersionId: string;
    userInput: string;
    models: CompareRunModel[];
}
