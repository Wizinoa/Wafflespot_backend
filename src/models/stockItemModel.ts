import mongoose, { Schema, Document } from "mongoose";

export interface IStockItem extends Document {
    name: string;
    unit: string; // e.g., kg, ltr, pcs, pkt
    quantity: number;
    shopType: "Waffle" | "Cafe" | "Both";
}

const stockItemSchema = new Schema<IStockItem>(
    {
        name: { type: String, required: true },
        unit: { type: String, required: true },
        quantity: { type: Number, default: 0 },
        shopType: { type: String, enum: ["Waffle", "Cafe", "Both"], required: true },
    },
    { timestamps: true }
);

export const StockItem = mongoose.model<IStockItem>("StockItem", stockItemSchema);
