import {Router} from "express";
import { checkInHandler, checkOutHandler } from "../controllers/punchController.js";
const router = Router();
router.post("/check-in",checkInHandler);
router.post("/check-out",checkOutHandler);

export default router