import app from "./app";
import { env } from "./utils/env";
import { logger } from "./utils/logger";

const server = app.listen(env.PORT, () => {
    logger.info("PromptForge API listening", {
        url: `http://localhost:${env.PORT}`,
        environment: env.NODE_ENV
    });
});

const shutdown = () => {
    logger.info("Shutting down PromptForge API");
    server.close(() => {
        process.exit(0);
    });
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

process.on("uncaughtException", (error) => {
    logger.error("Uncaught exception", {
        error: error.message
    });
    shutdown();
});

process.on("unhandledRejection", (reason) => {
    logger.error("Unhandled rejection", {
        reason: String(reason)
    });
    shutdown();
});
