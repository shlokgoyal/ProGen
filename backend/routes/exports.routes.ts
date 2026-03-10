import { Router } from "express";

import { exportPromptController } from "../controllers/exports.controller";
import { requireRole } from "../middleware/authz";
import { asyncHandler } from "../utils/async-handler";

const router = Router();

router.post("/", requireRole("EDITOR"), asyncHandler(exportPromptController));

export default router;
