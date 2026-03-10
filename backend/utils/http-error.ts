export class HttpError extends Error {
    public readonly statusCode: number;
    public readonly code: string;
    public readonly details?: unknown;

    constructor(
        statusCode: number,
        code: string,
        message: string,
        details?: unknown
    ) {
        super(message);
        this.statusCode = statusCode;
        this.code = code;
        this.details = details;
    }
}

export const badRequest = (message: string, details?: unknown) =>
    new HttpError(400, "BAD_REQUEST", message, details);

export const unauthorized = (message: string) =>
    new HttpError(401, "UNAUTHORIZED", message);

export const forbidden = (message: string) =>
    new HttpError(403, "FORBIDDEN", message);

export const notFound = (message: string) =>
    new HttpError(404, "NOT_FOUND", message);

export const tooManyRequests = (message: string) =>
    new HttpError(429, "RATE_LIMITED", message);

export const internalError = (message: string, details?: unknown) =>
    new HttpError(500, "INTERNAL_ERROR", message, details);
