import { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import { HttpError } from "../errors/HttpError";

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  next: NextFunction,
): void {
  if (res.headersSent) {
    next(err);
    return;
  }
  if (err instanceof HttpError) {
    res.status(err.statusCode).json({
      message: err.message,
    });
    return;
  }

  if (err instanceof mongoose.Error.ValidationError) {
    res.status(400).json({
      message: "Некорректные данные запроса",
    });
    return;
  }
  if (
    err instanceof SyntaxError &&
    "type" in err &&
    err.type === "entity.parse.failed"
  ) {
    res.status(400).json({
      message: "Некорректный формат JSON",
    });
    return;
  }

  if (err instanceof mongoose.mongo.MongoServerError && err.code === 11000) {
    res.status(409).json({
      message: "Конфликт с существующими данными",
    });
    return;
  }
  res.status(500).json({
    message: "Внутренняя ошибка сервера",
  });
}
