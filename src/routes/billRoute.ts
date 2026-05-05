import express from "express";
import { getBills, createBill } from "../controllers/billController";
import { protect } from "../middleware/auth.middleware";

const billRouter = express.Router();

billRouter.get("/bills", protect, getBills);
billRouter.post("/bills", protect, createBill);

export default billRouter;
