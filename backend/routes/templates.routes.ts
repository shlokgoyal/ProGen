import { Router } from "express";

import {
    listTemplatesController,
    seedTemplatesController
} from "../controllers/templates.controller";
import { requireRole } from "../middleware/authz";
import { asyncHandler } from "../utils/async-handler";

const router = Router();

router.get("/", requireRole("VIEWER"), asyncHandler(listTemplatesController));
router.post(
    "/seed",
    requireRole("ADMIN"),
    asyncHandler(seedTemplatesController)
);

export default router;
