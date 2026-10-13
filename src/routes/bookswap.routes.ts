import { Router } from "express";

import {
	deleteBookswap,
	getAllBookswaps,
	getBookswap,
	updateBookswap,
} from "../controllers/bookswap.controller.js";
import { validateId } from "../middleware/validateId.middleware.js";

const router = Router();

router.param("id", validateId);

router.get("/", getAllBookswaps);
router.get("/:id", getBookswap);
router.patch("/:id", updateBookswap);
router.delete("/:id", deleteBookswap);

export default router;
