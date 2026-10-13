import express from "express";

import { errorHandler, notFound } from "./middleware/error.middleware.js";
import bookswapRoutes from "./routes/bookswap.routes.js";

const app = express();

app.use(express.json());

app.use("/api/v1/bookswaps", bookswapRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
