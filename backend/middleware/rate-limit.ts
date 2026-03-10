import { NextFunction, Request, Response } from "express";

import { env } from "../utils/env";
import { tooManyRequests } from "../utils/http-error";

type Counter = {
    count: number;
    resetAt: number;
};

const counters = new Map<string, Counter>();
const WINDOW_MS = 60_000;

export const rateLimit = (
    req: Request,
    _res: Response,
    next: NextFunction
): void => {
    const key = `${req.ip}:${req.path}`;
    const now = Date.now();

    const current = counters.get(key);
    if (!current || current.resetAt < now) {
        counters.set(key, {
            count: 1,
            resetAt: now + WINDOW_MS
        });
        next();
        return;
    }

    current.count += 1;
    if (current.count > env.REQUESTS_PER_MINUTE) {
        next(tooManyRequests("Rate limit exceeded for this endpoint"));
        return;
    }

    next();
};
