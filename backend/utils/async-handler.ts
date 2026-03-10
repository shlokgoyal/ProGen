import { NextFunction, Request, Response } from "express";

export type AsyncRoute = (
    req: Request,
    res: Response,
    next: NextFunction
) => Promise<void>;

export const asyncHandler = (handler: AsyncRoute) => {
    return (req: Request, res: Response, next: NextFunction): void => {
        handler(req, res, next).catch(next);
    };
};
