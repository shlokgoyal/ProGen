import { Request } from "express";

import { unauthorized } from "./http-error";

export const getWorkspaceId = (req: Request): string => {
    const value = req.header("x-workspace-id") ?? "default-workspace";
    if (!value.trim()) {
        throw unauthorized("Missing workspace context");
    }

    return value;
};
