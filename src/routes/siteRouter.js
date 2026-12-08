import {Router} from "express";
import { getSiteById, getSites } from "../controllers/siteController.js";


const router = Router();
router.get("/",getSites);
router.get("/:id",getSiteById);

export default router;