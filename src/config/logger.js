// import pino (default import)
//
// create a logger with pino({...}) and these options:
//   level: from process.env.LOG_LEVEL, falling back to "info"
//   redact: a list of paths that must never be logged, e.g.
//           "req.headers.authorization", "req.headers.cookie"
//   transport: { targets: [ ... ] } with TWO targets:
//      1. target "pino-pretty",  options { colorize: true }           → the terminal
//      2. target "pino/file",    options { destination: "logs/app.log", mkdir: true } → the file
//
// export default the logger

import pino from "pino";

const logger =pino({
  level: process.env.LOG_LEVEL || "info",
  redact: ["req.headers.authorization", "req.headers.cookie"],
  transport: {
    targets: [
      { target: "pino-pretty", options: { colorize: true } },
      {
        target: "pino/file",
        options: { destination: "logs/app.log", mkdir: true },
      },
    ],
  },
});
export default logger;