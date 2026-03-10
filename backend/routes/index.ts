import { Router } from "express";

import exportsRoutes from "./exports.routes";
import playgroundRoutes from "./playground.routes";
import promptsRoutes from "./prompts.routes";
import templatesRoutes from "./templates.routes";
import { healthController } from "../controllers/health.controller";

const router = Router();

router.get("/health", healthController);
router.use("/prompts", promptsRoutes);
router.use("/templates", templatesRoutes);
router.use("/playground", playgroundRoutes);
router.use("/exports", exportsRoutes);

export default router;
