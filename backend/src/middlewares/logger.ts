import winston from "winston";
import expressWinston from "express-winston";

const requestWhitelist = ["method", "path", "httpVersion"];
const logFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.json(),
);

export const requestLogger = expressWinston.logger({
  msg: "HTTP {{req.method}} {{req.path}}",
  requestWhitelist,
  responseWhitelist: ["statusCode"],
  transports: [new winston.transports.File({ filename: "request.log" })],
  format: logFormat,
});

export const errorLogger = expressWinston.errorLogger({
  exceptionToMeta: (err: unknown) => {
    const errorMeta: Record<string, string | number> = {};
    if (err instanceof Error) {
      errorMeta.name = err.name;
      if ("statusCode" in err && typeof err.statusCode === "number") {
        errorMeta.statusCode = err.statusCode;
      }
      if ("type" in err && typeof err.type === "string") {
        errorMeta.type = err.type;
      }
    }
    return { error: errorMeta };
  },
  requestWhitelist,
  transports: [new winston.transports.File({ filename: "error.log" })],
  format: logFormat,
});
