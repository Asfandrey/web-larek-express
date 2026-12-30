import { Request, Response, NextFunction } from "express";
import { randomUUID } from "node:crypto";
import Product from "../models/product";
import { BadRequestError } from "../errors/BadRequestError";

export async function createOrder(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { total, items } = req.body;

    const products = await Product.find({
      _id: {
        $in: items,
      },
    });
    if (products.length !== items.length) {
      throw new BadRequestError("Некоторые товары не найдены");
    }

    const calculatedTotal = products.reduce((acc, item) => {
      if (item.price === null || item.price === undefined) {
        throw new BadRequestError("Некоторые товары недоступны для покупки");
      }
      return acc + item.price;
    }, 0);

    if (calculatedTotal !== total) {
      throw new BadRequestError("Некорректная стоимость заказа");
    }

    const id = randomUUID();

    res.status(200).json({ id, total: calculatedTotal });
  } catch (err) {
    next(err);
  }
}
