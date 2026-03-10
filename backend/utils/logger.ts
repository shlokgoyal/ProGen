type Level = "info" | "warn" | "error";

const log = (
    level: Level,
    message: string,
    metadata?: Record<string, unknown>
) => {
    const payload = {
        level,
        message,
        timestamp: new Date().toISOString(),
        ...(metadata ? { metadata } : {})
    };

    const line = JSON.stringify(payload);
    if (level === "error") {
        console.error(line);
        return;
    }

    console.log(line);
};

export const logger = {
    info: (message: string, metadata?: Record<string, unknown>) =>
        log("info", message, metadata),
    warn: (message: string, metadata?: Record<string, unknown>) =>
        log("warn", message, metadata),
    error: (message: string, metadata?: Record<string, unknown>) =>
        log("error", message, metadata)
};
