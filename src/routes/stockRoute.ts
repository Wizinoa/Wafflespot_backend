import express from "express";
import { getStockItems, addStockItem, updateStockItem, deleteStockItem } from "../controllers/stockController";
import { protect, adminOnly } from "../middleware/auth.middleware";

const stockRouter = express.Router();

stockRouter.get("/stock", protect, getStockItems);
stockRouter.post("/stock", protect, adminOnly, addStockItem);
stockRouter.put("/stock/:id", protect, adminOnly, updateStockItem);
stockRouter.delete("/stock/:id", protect, adminOnly, deleteStockItem);

export default stockRouter;
