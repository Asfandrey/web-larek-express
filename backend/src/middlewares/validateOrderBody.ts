import { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import validator from "validator";
import { BadRequestError } from "../errors/BadRequestError";

export function validateOrderBody(
  req: Request,
  _res: Response,
  next: NextFunction,
) {
  try {
    if (
      typeof req.body !== "object" ||
      Array.isArray(req.body) ||
      req.body === null
    ) {
      throw new BadRequestError("Некорректный запрос");
    }

    const { payment, email, phone, address, total, items } = req.body;

    if (payment !== "card" && payment !== "online") {
      throw new BadRequestError("Некорректный запрос");
    }
    if (typeof email !== "string" || !validator.isEmail(email)) {
      throw new BadRequestError("Некорректный запрос");
    }
    if (
      typeof address !== "string" ||
      !address.trim() ||
      typeof phone !== "string" ||
      !phone.trim()
    ) {
      throw new BadRequestError("Некорректный запрос");
    }
    if (!Number.isFinite(total)) {
      throw new BadRequestError("Некорректный запрос");
    }
    if (!Array.isArray(items) || items.length === 0) {
      throw new BadRequestError("Некорректный запрос");
    }
    if (
      !items.every(
        (item) =>
          typeof item === "string" && mongoose.isObjectIdOrHexString(item),
      )
    ) {
      throw new BadRequestError("Некорректный запрос");
    }

    const lowerItems = items.map((item: string) => item.toLowerCase());
    const uniqueItems = new Set(lowerItems);

    if (items.length !== uniqueItems.size) {
      throw new BadRequestError("Заказ содержит повторяющиеся товары");
    }

    next();
  } catch (err) {
    next(err);
  }
}
