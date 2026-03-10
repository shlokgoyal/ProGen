import { Router } from "express";

import {
    compilePromptController,
    createPromptController,
    getPromptController,
    listPromptsController,
    optimizePromptController,
    scorePromptController
} from "../controllers/prompts.controller";
import { requireRole } from "../middleware/authz";
import { asyncHandler } from "../utils/async-handler";

const router = Router();

router.post(
    "/compile",
    requireRole("EDITOR"),
    asyncHandler(compilePromptController)
);
router.post("/", requireRole("EDITOR"), asyncHandler(createPromptController));
router.get("/", requireRole("VIEWER"), asyncHandler(listPromptsController));
router.get(
    "/:promptId",
    requireRole("VIEWER"),
    asyncHandler(getPromptController)
);
router.post(
    "/:promptId/optimize",
    requireRole("EDITOR"),
    asyncHandler(optimizePromptController)
);
router.post(
    "/score",
    requireRole("EDITOR"),
    asyncHandler(scorePromptController)
);

export default router;
