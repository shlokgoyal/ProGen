import { PromptCategory } from "@prisma/client";

export const defaultTemplates: Array<{
    name: string;
    category: PromptCategory;
    description: string;
    content: string;
}> = [
    {
        name: "AI Agent Core",
        category: "AI_AGENT",
        description: "General autonomous agent baseline.",
        content: "Role Definition\nYou are an execution-focused AI agent..."
    },
    {
        name: "Customer Support Chatbot",
        category: "CHATBOT",
        description: "Customer support flows with policy safety.",
        content: "Role Definition\nYou are a support chatbot..."
    },
    {
        name: "Long-Form Summarizer",
        category: "SUMMARIZATION",
        description: "Faithful and concise summarization template.",
        content:
            "Role Definition\nYou summarize source material without adding facts..."
    },
    {
        name: "Transcription Structurer",
        category: "TRANSCRIPTION",
        description: "Convert transcripts into structured notes.",
        content:
            "Role Definition\nYou process transcript text into structured output..."
    },
    {
        name: "Coding Assistant",
        category: "CODING_ASSISTANT",
        description: "Code generation and review with constraints.",
        content: "Role Definition\nYou are a senior coding assistant..."
    },
    {
        name: "Marketing Campaign Writer",
        category: "MARKETING_CONTENT",
        description: "Brand-aligned marketing content generation.",
        content: "Role Definition\nYou create high-conversion marketing copy..."
    },
    {
        name: "Data Extraction Schema",
        category: "DATA_EXTRACTION",
        description: "Structured data extraction with strict schema.",
        content: "Role Definition\nYou extract fields into JSON schema..."
    }
];
