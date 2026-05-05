import mongoose, { Schema, Document } from "mongoose";

export interface IStockUpdate extends Document {
    stockItemId: mongoose.Types.ObjectId;
    type: "Opening Stock" | "Closing Stock" | "Damaged Stock";
    quantity: number;
    shopType: "Waffle" | "Cafe" | "Both";
    branch?: string;
    date: Date;
}

const stockUpdateSchema = new Schema<IStockUpdate>(
    {
        stockItemId: { type: Schema.Types.ObjectId, ref: "StockItem", required: true },
        type: { 
            type: String, 
            enum: ["Opening Stock", "Closing Stock", "Damaged Stock"], 
            required: true 
        },
        quantity: { type: Number, required: true },
        shopType: { type: String, enum: ["Waffle", "Cafe", "Both"], required: true },
        branch: { type: String, default: "Branch 1" },
        date: { type: Date, default: Date.now },
    },
    { timestamps: true }
);

export const StockUpdate = mongoose.model<IStockUpdate>("StockUpdate", stockUpdateSchema);
