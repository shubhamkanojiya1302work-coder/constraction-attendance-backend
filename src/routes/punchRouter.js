import {Router} from "express";
import { checkInHandler } from "../controllers/punchController.js";
const router = Router();
router.post("/check-in",checkInHandler);

export default router