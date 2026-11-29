import { Router } from "express";
import {
  getWorkers,
  getWorkerById,
  createWorkerHandler,
  updateWorkerHandler,
  deactivateWorkerHandler,
  activateWorkerHandler,
} from "../controllers/workerController.js";
    
const router = Router();
router.get("/", getWorkers);
router.get("/:id", getWorkerById);
router.post("/", createWorkerHandler);
router.put("/:id", updateWorkerHandler);
router.patch("/:id/deactivate", deactivateWorkerHandler);
router.patch("/:id/activate",activateWorkerHandler)
export default router;
