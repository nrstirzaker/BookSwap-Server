import { Router } from "express";

import {
	deleteBookswap,
	getAllBookswaps,
	getBookswap,
	updateBookswap,
} from "../controllers/bookswap.controller.js";
import { validateBody } from "../middleware/validateBody.middleware.js";
import { validateId } from "../middleware/validateId.middleware.js";
import { updateBookswapSchema } from "../validation/bookswap.validation.js";

const router = Router();

router.param("id", validateId);

router.get("/", getAllBookswaps);
router.get("/:id", getBookswap);
router.patch("/:id", validateBody(updateBookswapSchema), updateBookswap);
router.delete("/:id", deleteBookswap);

export default router;
