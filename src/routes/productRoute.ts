import express from "express";
import { getProducts, addProduct, updateProduct, deleteProduct } from "../controllers/productController";
import { protect, adminOnly } from "../middleware/auth.middleware";

const productRouter = express.Router();

productRouter.get("/products", protect, getProducts);
productRouter.post("/products", protect, adminOnly, addProduct);
productRouter.put("/products/:id", protect, adminOnly, updateProduct);
productRouter.delete("/products/:id", protect, adminOnly, deleteProduct);

export default productRouter;
