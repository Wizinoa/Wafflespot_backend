import { Request, Response } from "express";
import { Product } from "../models/productModel";

export const getProducts = async (req: Request, res: Response) => {
    try {
        const { shopType } = req.query;
        let filter: any = {};
        if (shopType && typeof shopType === "string") {
            filter.shopType = { $in: [shopType, "Both"] };
        }
        const products = await Product.find(filter).sort({ name: 1 });
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

export const addProduct = async (req: Request, res: Response) => {
    try {
        const { name, price, shopType } = req.body;
        const product = await Product.create({ name, price, shopType });
        res.status(201).json(product);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

export const updateProduct = async (req: Request, res: Response) => {
    try {
        const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

export const deleteProduct = async (req: Request, res: Response) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: "Product deleted" });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};
