import session from "express-session";
import connectPgSimple from "connect-pg-simple";
import pool from "./config/db.js";
import express from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import logger from "./config/logger.js";
import {notFound, errorHandler} from "./middlewares/errorHandler.js";
import healthRouter from "./routes/healthRouter.js";
import workerRouter from "./routes/workerRouter.js";
import siteRouter from "./routes/siteRouter.js";
import punchRouter from "./routes/punchRouter.js";
import authRouter from "./routes/authRouter.js"
const PgSession = connectPgSimple(session);
const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());
app.use(pinoHttp({ logger })) 
app.use(
  session({
    store: new PgSession({ pool, createTableIfMissing: true }),
    secret: process.env.SESSION_SECRET,
    name: "fieldsite.sid",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 12 * 60 * 60 * 1000,
    },
  }));
//end points

app.use("/api",healthRouter); //use this /api
app.use("/api/workers",workerRouter);
app.use("/api/sites",siteRouter);
app.use("/api/punches",punchRouter);
app.use("/api/auth", authRouter)
app.use(notFound);
app.use(errorHandler);


export default app


