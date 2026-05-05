import { Request, Response } from "express";
import { Bill } from "../models/billModel";
import { StockItem } from "../models/stockItemModel";

export const getDashboardStats = async (req: Request, res: Response) => {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Today's Revenue
        const todayBills = await Bill.find({
            createdAt: { $gte: today },
        });

        const todayRevenue = todayBills.reduce((acc, bill) => acc + bill.totalAmount, 0);

        // Waffle Revenue
        const waffleRevenue = todayBills
            .filter(bill => bill.shopType === "Waffle")
            .reduce((acc, bill) => acc + bill.totalAmount, 0);

        // Cafe Revenue
        const cafeRevenue = todayBills
            .filter(bill => bill.shopType === "Cafe")
            .reduce((acc, bill) => acc + bill.totalAmount, 0);

        // Both Revenue
        const bothRevenue = todayBills
            .filter(bill => bill.shopType === "Both")
            .reduce((acc, bill) => acc + bill.totalAmount, 0);

        // Recent Bills
        const recentBills = await Bill.find()
            .sort({ createdAt: -1 })
            .limit(5);

        // Stock Alerts (Quantity < 5 for demo, usually use minQtyAlert)
        const stockAlerts = await StockItem.find({
            quantity: { $lt: 5 },
        }).limit(5);

        res.json({
            todayRevenue,
            waffleRevenue,
            cafeRevenue,
            bothRevenue,
            recentBills,
            stockAlerts,
        });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};
