import express from "express";

import bookswapRoutes from "./routes/bookswap.routes.js";

const app = express();

app.use(express.json());

app.use("/api/v1/bookswaps", bookswapRoutes);

export default app;

//  hello test