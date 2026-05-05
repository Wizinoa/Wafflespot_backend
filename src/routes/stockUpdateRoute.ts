import express from "express";
import { getStockUpdates, createStockUpdate } from "../controllers/stockUpdateController";
import { protect } from "../middleware/auth.middleware";

const stockUpdateRouter = express.Router();

stockUpdateRouter.get("/stock-updates", protect, getStockUpdates);
stockUpdateRouter.post("/stock-updates", protect, createStockUpdate);

export default stockUpdateRouter;
