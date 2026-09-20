import { Router } from "express";

import {
	deleteBookswap,
	getAllBookswaps,
	getBookswap,
	updateBookswap,
} from "../controllers/bookswap.controller.js";

const router = Router();

router.get("/", getAllBookswaps);
router.get("/:id", getBookswap);
router.patch("/:id", updateBookswap);
router.delete("/:id", deleteBookswap);

export default router;
