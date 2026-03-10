export const appConfig = {
    name: "PromptForge",
    backendBaseUrl:
        process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080/api",
    workspaceId: process.env.NEXT_PUBLIC_WORKSPACE_ID ?? "default-workspace"
} as const;
