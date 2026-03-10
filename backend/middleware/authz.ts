import { NextFunction, Request, Response } from "express";

import { forbidden, unauthorized } from "../utils/http-error";

const roleRank: Record<string, number> = {
    VIEWER: 1,
    EDITOR: 2,
    ADMIN: 3,
    OWNER: 4
};

export const requireWorkspaceContext = (
    req: Request,
    _res: Response,
    next: NextFunction
): void => {
    const workspaceId = req.header("x-workspace-id");
    if (!workspaceId) {
        next(unauthorized("Missing x-workspace-id header"));
        return;
    }

    next();
};

export const requireRole = (
    minimumRole: "VIEWER" | "EDITOR" | "ADMIN" | "OWNER"
) => {
    return (req: Request, _res: Response, next: NextFunction): void => {
        const role = (req.header("x-workspace-role") ?? "EDITOR").toUpperCase();
        const roleScore = roleRank[role] ?? 0;

        if (roleScore < roleRank[minimumRole]) {
            next(
                forbidden(
                    `Insufficient role. Requires at least ${minimumRole}.`
                )
            );
            return;
        }

        next();
    };
};
