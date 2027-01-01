import { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import { BadRequestError } from "../errors/BadRequestError";

export function validateProductId(
  req: Request,
  _res: Response,
  next: NextFunction,
) {
  const { id } = req.params;

  if (!mongoose.isObjectIdOrHexString(id)) {
    const err = new BadRequestError("Некорректные данные запроса");
    next(err);
    return;
  }
  next();
}
