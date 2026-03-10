import cors from "cors";
import express from "express";

import { requireWorkspaceContext } from "./middleware/authz";
import { errorHandler, notFoundHandler } from "./middleware/error-handler";
import { rateLimit } from "./middleware/rate-limit";
import { requestContext } from "./middleware/request-context";
import routes from "./routes";
import { env } from "./utils/env";

const app = express();

app.use(
    cors({
        origin: env.CORS_ORIGIN,
        credentials: true
    })
);
app.use(requestContext);
app.use(rateLimit);
app.use(requireWorkspaceContext);
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

app.use("/api", routes);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
