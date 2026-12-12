import { findWorkerById } from "../models/user_main.js";
import { findActiveSiteByCode } from "../models/site_model.js";
import { punchSchema } from "../validator/punchValidator.js";
import { formatZodError } from "../validator/zod.js";
import { createPunch, findTodaysPunc} from "../models/punch.js"
import logger from "../config/logger.js";


export const checkInHandler = async (req, res) => {
  const checkInResult = punchSchema.safeParse(req.body ?? {});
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
    res.status(201).json(punch);
    req.log.info({workerId: workerData.workerId, siteId: activeSite.id,punchId: punch.id});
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

export const checkOutHandler = async (req,res)=>{
  const punchInputResult = punchSchema.safeParse(req.body ?? {});
   if (!punchInputResult.success) {
    const error1 = punchInputResult.error.issues;
    return res
      .status(400)
      .json({ message: "validation failed", errors: formatZodError(error1) });
  }
  const workerData = punchInputResult.data;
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
  const checkIn = await findTodaysPunc({workerId:workerData.workerId,punchType:"check_in"})
  if (!checkIn)
  {
    return res.status(409).json({message: " You must check in before checking out"})
  }
  if(checkIn.site_id !== activeSite.id)
  {
    return res.status(400).json({message :"Please checkout at the site you checked in at"})
  }

  try{
    const punchout = await createPunch({workerId:workerData.workerId,siteId:activeSite.id,punchType:"check_out"});
    res.status(201).json("worker checked out");

    logger.info({statusCode: 200, message: "Punch created successfully"});
  }
  catch(error){
     if (error.code === "23505") {
      return res
        .status(409)
        .json({ message: "Already checked out today" });
    }
    throw error;    
  }
}