import { Request, Response } from "express";
import { Bill } from "../models/billModel";
import { Product } from "../models/productModel";

export const getBills = async (req: Request, res: Response) => {
    try {
        const { shopType, branch } = req.query;
        let filter: any = {};
        if (shopType && typeof shopType === "string") {
            filter.shopType = shopType;
        }
        if (branch && typeof branch === "string") {
            filter.branch = branch;
        }
        const bills = await Bill.find(filter).sort({ createdAt: -1 });
        res.json(bills);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

export const createBill = async (req: any, res: Response) => {
    try {
        const { customerName, customerPhone, items, subTotal, taxAmount, discount, totalAmount, paymentMode, shopType, branch } = req.body;

        // Generate Bill Number (Format: WS-YYYYMMDD-XXXX)
        const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, "");
        const lastBill = await Bill.findOne().sort({ createdAt: -1 });
        let sequence = "0001";
        if (lastBill && lastBill.billNumber.includes(dateStr)) {
            const lastSeq = parseInt(lastBill.billNumber.split("-")[2]);
            sequence = String(lastSeq + 1).padStart(4, "0");
        }
        const prefix = shopType === "Waffle" ? "WS" : shopType === "Cafe" ? "CS" : "BS";
        const billNumber = `${prefix}-${dateStr}-${sequence}`;

        const bill = await Bill.create({
            billNumber,
            customerName,
            customerPhone,
            items,
            subTotal,
            taxAmount,
            discount,
            totalAmount,
            paymentMode,
            shopType,
            branch,
            createdBy: req.user._id
        });

        res.status(201).json(bill);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};
