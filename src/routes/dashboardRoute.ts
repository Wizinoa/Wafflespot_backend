import express from "express";
import { getDashboardStats } from "../controllers/dashboardController";
import { protect } from "../middleware/auth.middleware";

const dashboardRouter = express.Router();

dashboardRouter.get("/dashboard/stats", protect, getDashboardStats);

export default dashboardRouter;
