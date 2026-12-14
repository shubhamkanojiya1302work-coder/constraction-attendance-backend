import {Router} from "express";
import { checkInHandler, checkOutHandler, myLogHandler } from "../controllers/punchController.js";
const router = Router();
router.post("/check-in",checkInHandler);
router.post("/check-out",checkOutHandler);
router.get("/my-log", myLogHandler);

export default router