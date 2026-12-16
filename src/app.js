import express from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import logger from "./config/logger.js";
import {notFound, errorHandler} from "./middlewares/errorHandler.js";
import healthRouter from "./routes/healthRouter.js";
import workerRouter from "./routes/workerRouter.js";
import siteRouter from "./routes/siteRouter.js";
import punchRouter from "./routes/punchRouter.js";
const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());
app.use(pinoHttp({ logger })) 

//end points

app.use("/api",healthRouter); //use this /api
app.use("/api/workers",workerRouter);
app.use("/api/sites",siteRouter);
app.use("/api/punches",punchRouter)
app.use(notFound);
app.use(errorHandler);


export default app


