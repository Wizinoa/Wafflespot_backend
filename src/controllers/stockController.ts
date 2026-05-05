import { Request, Response } from "express";
import { StockItem } from "../models/stockItemModel";

export const getStockItems = async (req: Request, res: Response) => {
    try {
        const { shopType } = req.query;
        let filter: any = {};
        if (shopType && typeof shopType === "string") {
            filter.shopType = { $in: [shopType, "Both"] };
        }
        const items = await StockItem.find(filter).sort({ name: 1 });
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

export const addStockItem = async (req: Request, res: Response) => {
    try {
        const { name, unit, quantity, shopType } = req.body;
        const item = await StockItem.create({ name, unit, quantity, shopType });
        res.status(201).json(item);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

export const updateStockItem = async (req: Request, res: Response) => {
    try {
        const item = await StockItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(item);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

export const deleteStockItem = async (req: Request, res: Response) => {
    try {
        await StockItem.findByIdAndDelete(req.params.id);
        res.json({ message: "Item deleted" });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};
