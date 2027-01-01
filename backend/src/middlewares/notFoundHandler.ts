import { Request, Response, NextFunction } from "express";
import { NotFoundError } from "../errors/NotFoundError";

export function notFoundHandler(
  _req: Request,
  _res: Response,
  next: NextFunction,
): void {
  const err = new NotFoundError("Запрашиваемый ресурс не найден");
  next(err);
}
