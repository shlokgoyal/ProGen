import { Router } from "express";

import { compareRunController } from "../controllers/playground.controller";
import { requireRole } from "../middleware/authz";
import { asyncHandler } from "../utils/async-handler";

const router = Router();

router.post(
    "/compare",
    requireRole("EDITOR"),
    asyncHandler(compareRunController)
);

export default router;
