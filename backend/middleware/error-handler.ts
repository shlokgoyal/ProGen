import { NextFunction, Request, Response } from "express";

import { HttpError } from "../utils/http-error";
import { logger } from "../utils/logger";

export const notFoundHandler = (_req: Request, res: Response): void => {
    res.status(404).json({
        error: {
            code: "NOT_FOUND",
            message: "Route not found"
        }
    });
};

export const errorHandler = (
    error: unknown,
    req: Request,
    res: Response,
    _next: NextFunction
): void => {
    if (error instanceof HttpError) {
        res.status(error.statusCode).json({
            error: {
                code: error.code,
                message: error.message,
                details: error.details,
                requestId: req.requestId
            }
        });
        return;
    }

    logger.error("Unhandled API error", {
        requestId: req.requestId,
        path: req.path,
        method: req.method,
        error: error instanceof Error ? error.message : "Unknown"
    });

    res.status(500).json({
        error: {
            code: "INTERNAL_ERROR",
            message: "Unexpected server error",
            requestId: req.requestId
        }
    });
};
