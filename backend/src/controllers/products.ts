import { Request, Response, NextFunction } from "express";
import Product from "../models/product";
import { NotFoundError } from "../errors/NotFoundError";

export async function getProducts(
  _req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const items = await Product.find({});
    const total = items.length;

    res.status(200).json({
      total,
      items,
    });
  } catch (err) {
    next(err);
  }
}

export async function createProduct(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { title, price, category, image, description } = req.body;

    const product = await Product.create({
      title,
      price,
      category,
      image,
      description,
    });

    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
}

export async function getProductById(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);

    if (!product) {
      throw new NotFoundError("Товар не найден");
    }

    res.status(200).json(product);
  } catch (err) {
    next(err);
  }
}

export async function updateProduct(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { id } = req.params;

    const { title, price, category, image, description } = req.body;

    const product = await Product.findByIdAndUpdate(
      id,
      {
        $set: {
          title,
          price,
          category,
          image,
          description,
        },
      },
      {
        new: true,
        runValidators: true,
      },
    );
    if (!product) {
      throw new NotFoundError("Товар не найден");
    }
    res.status(200).json(product);
  } catch (err) {
    next(err);
  }
}

export async function deleteProduct(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { id } = req.params;

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      throw new NotFoundError("Товар не найден");
    }
    res.status(200).json(product);
  } catch (err) {
    next(err);
  }
}
