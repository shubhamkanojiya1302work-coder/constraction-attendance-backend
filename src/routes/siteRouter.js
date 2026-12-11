import {Router} from "express";
import { createSiteHandler, getSiteById, getSites, updateSiteHandler } from "../controllers/siteController.js";


const router = Router();
router.get("/",getSites);
router.get("/:id",getSiteById);
router.post("/",createSiteHandler);
router.put("/:id",updateSiteHandler)

export default router;