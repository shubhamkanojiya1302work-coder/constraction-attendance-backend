import {
  findAllWorkers,
  findWorkerById,
  createWorker,
  updateWorker,
  deactivateWorker,
  activateWorker,
} from "../models/user_main.js";

import {parseId} from "../validator/idValidator.js"
import { formatZodError } from "../validator/zod.js";
import { workerSchema} from "../validator/workerValidator.js";


export const getWorkers = async (req, res) => {
  const workerData = await findAllWorkers();
  res.json(workerData);
};



export const getWorkerById = async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ message: "invalid worker id" });
  }
  const getData = await findWorkerById(id);
  if (!getData) {
    return res.status(404).json({ message: "worker not found" });
  }
  res.json(getData);
};

export const createWorkerHandler = async (req, res) => {
  const workerResult = workerSchema.safeParse(req.body ?? {});
  if (!workerResult.success) {
    const error1 = workerResult.error.issues
    return res.status(400).json({ message: "validation Failed" ,errors: formatZodError(error1)});
  }
  try {
    const validateData = workerResult.data;
    const worker = await createWorker({
      name: validateData.name,
      phone: validateData.phone || null,
      trade: validateData.trade,
    });
    res.status(201).json(worker);
  } catch (error) {
    if (error.code === "23505") {
      return res
        .status(409)
        .json({ message: "A worker with this phone number already exists" });
    }
    throw error;
  }
};

export const updateWorkerHandler = async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ message: "invalid worker id" });
  }
  const workerResult = workerSchema.safeParse(req.body ?? {} )
  if (!workerResult.success)
  {
    const error1 = workerResult.error.issues;
    return res.status(400).json({message:"validation Failed", errors: formatZodError(error1)})
  
  }
    try {
      const valideData = workerResult.data    
      const updateUser = await updateWorker(id, {
        name:  valideData.name,
        phone: valideData.phone || null,
        trade: valideData.trade,
    }) ;
    if (!updateUser) {
      return res.status(404).json({ message: "worker not found" });
    }

    res.status(200).json(updateUser);
  } catch (error) {
    if (error.code === "23505") {
      return res
        .status(409)
        .json({ message: "A worker with this phone number already exists" });
    }
    throw error;
  }
};

export const deactivateWorkerHandler = async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ message: "invalid worker id" });
  }

  const deactivateWorkerStatus = await deactivateWorker(id);
  if (!deactivateWorkerStatus) {
    return res.status(404).json({ message: "worker not found" });
  }

  res.status(200).json(deactivateWorkerStatus);
};

export const activateWorkerHandler = async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ message: "invalid worker id" });
  }

  const activateWorkerStatus = await activateWorker(id);
  if (!activateWorkerStatus) {
    return res.status(404).json({ message: "worker not found" });
  }

  res.status(200).json(activateWorkerStatus);
};
