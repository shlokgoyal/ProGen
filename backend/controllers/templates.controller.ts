import { Request, Response } from "express";

import { listTemplates, seedTemplates } from "../services/prompt.repository";
import { defaultTemplates } from "../services/template.service";
import { getWorkspaceId } from "../utils/workspace";

export const listTemplatesController = async (
    req: Request,
    res: Response
): Promise<void> => {
    const workspaceSlug = getWorkspaceId(req);
    const templates = await listTemplates(workspaceSlug);
    res.status(200).json(templates);
};

export const seedTemplatesController = async (
    req: Request,
    res: Response
): Promise<void> => {
    const workspaceSlug = getWorkspaceId(req);
    const templates = await seedTemplates(workspaceSlug, defaultTemplates);
    res.status(201).json(templates);
};
