import { findWorkerById } from "../models/user_main.js";
import { findActiveSiteByCode } from "../models/site_model.js";
import { checkInSchema } from "../validator/punchValidator.js";
import { formatZodError } from "../validator/zod.js";
import { createPunch} from "../models/punch.js"


export const checkInHandler = async (req, res) => {
  const checkInResult = checkInSchema.safeParse(req.body ?? {});
  if (!checkInResult.success) {
    const error1 = checkInResult.error.issues;
    return res
      .status(400)
      .json({ message: "validation failed", errors: formatZodError(error1) });
  }
  const workerData = checkInResult.data
  const worker = await findWorkerById(workerData.workerId);
  
  if (!worker)
  {
    return res.status(404).json({message:"Worker not found"});
  } 
  if (!worker.is_active)
  {
    return res.status(403).json({message:"Worker is inactive"});
  }
  const activeSite = await findActiveSiteByCode(workerData.accessCode);
  if(!activeSite)
  {
     return res.status(400).json({message:"Invalid site code"});
  }
  
  try{
    const punch = await createPunch({workerId: workerData.workerId, siteId: activeSite.id, punchType: "check_in" })
    res.status(201).json(punch)
  }
  catch(error){    
    if (error.code === "23505") {
      return res
        .status(409)
        .json({ message: "Already checked in today" });
    }
    throw error;    
  }
  }