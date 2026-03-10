import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
    NODE_ENV: z
        .enum(["development", "test", "production"])
        .default("development"),
    PORT: z.coerce.number().int().min(1).max(65535).default(8080),
    DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
    OPENAI_API_KEY: z.string().optional(),
    ANTHROPIC_API_KEY: z.string().optional(),
    CORS_ORIGIN: z.string().default("http://localhost:3000"),
    REQUESTS_PER_MINUTE: z.coerce.number().int().positive().default(120),
    OPENAI_DEFAULT_MODEL: z.string().default("gpt-4.1-mini"),
    ANTHROPIC_DEFAULT_MODEL: z.string().default("claude-3-5-sonnet-latest")
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
    console.error(
        "Invalid environment variables",
        parsed.error.flatten().fieldErrors
    );
    process.exit(1);
}

export const env = parsed.data;
