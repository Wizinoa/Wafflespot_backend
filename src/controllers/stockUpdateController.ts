import { Request, Response } from "express";
import { StockUpdate } from "../models/stockUpdateModel";
import { StockItem } from "../models/stockItemModel";

export const getStockUpdates = async (req: Request, res: Response) => {
    try {
        const { shopType, date, branch } = req.query;
        let filter: any = {};
        if (shopType && typeof shopType === "string") {
            filter.shopType = shopType;
        }
        if (branch && typeof branch === "string") {
            filter.branch = branch;
        }
        if (date && typeof date === "string") {
            const start = new Date(date);
            start.setHours(0, 0, 0, 0);
            const end = new Date(date);
            end.setHours(23, 59, 59, 999);
            filter.date = { $gte: start, $lte: end };
        }

        const updates = await StockUpdate.find(filter)
            .populate("stockItemId")
            .sort({ createdAt: -1 });
        res.json(updates);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

export const createStockUpdate = async (req: any, res: Response) => {
    try {
        const { stockItemId, type, quantity, shopType, branch } = req.body;
        
        // Create the log
        const update = await StockUpdate.create({
            stockItemId,
            type,
            quantity,
            shopType,
            branch,
            date: new Date()
        });

        // Update actual stock quantity
        const stockItem = await StockItem.findById(stockItemId);
        if (stockItem) {
            if (type === "Opening Stock" || type === "Purchase") {
                stockItem.quantity += quantity;
            } else if (type === "Closing Stock" || type === "Damaged Stock" || type === "Usage") {
                stockItem.quantity -= quantity;
            }
            await stockItem.save();
        }

        res.status(201).json(update);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};
