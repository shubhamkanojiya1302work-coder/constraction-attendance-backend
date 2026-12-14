import { findWorkerById } from "../models/user_main.js";
import { findActiveSiteByCode } from "../models/site_model.js";
import { punchSchema } from "../validator/punchValidator.js";
import { formatZodError } from "../validator/zod.js";
import { createPunch, findTodaysPunch, findPunchesByWorker } from "../models/punch.js"
import { parseId } from "../validator/idValidator.js";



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
    req.log.info({workerId: workerData.workerId, siteId: activeSite.id,punchId: punch.id}, "worker checked in");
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
  const checkIn = await findTodaysPunch({workerId:workerData.workerId,punchType:"check_in"})
  if (!checkIn)
  {
    return res.status(409).json({message: "You must check in before checking out"})
  }
  if(checkIn.site_id !== activeSite.id)
  {
    return res.status(400).json({message :"Please check out at the site you checked in at"})
  }

  try{
    const punchout = await createPunch({workerId:workerData.workerId,siteId:activeSite.id,punchType:"check_out"});
    res.status(201).json(punchout);  
    req.log.info({workerId:workerData.workerId,siteId:activeSite.id, punchId:punchout.id},"worker checked out")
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

// export async myLogHandler (req, res)
//   // TODO: take workerId from the session after login
//   1. parseId(req.query.workerId) → null → 400 "Invalid worker id"
//   2. findWorkerById → not found → 404 "Worker not found"
//   3. const punches = await findPunchesByWorker(id)
//   4. respond 200 with the list (an empty list is fine: a new worker has no history yet)

export const myLogHandler = async (req, res) => {
  const id = parseId(req.query.workerId);
  if (id === null) {
    return res.status(400).json({ message: "Invalid worker id" });
  }
  const worker = await findWorkerById(id);
  if (!worker) {
    return res.status(404).json({ message: "Worker not found" });
  }
  const punches = await findPunchesByWorker(id);
  res.status(200).json(punches);
};
