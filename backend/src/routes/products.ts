import { Router } from "express";
import {
  getProducts,
  createProduct,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/products";
import { validateProductId } from "../middlewares/validateProductId";

const router = Router();

router.get("/", getProducts);
router.get("/:id", validateProductId, getProductById);
router.post("/", createProduct);
router.patch("/:id", validateProductId, updateProduct);
router.delete("/:id", validateProductId, deleteProduct)

export default router;
