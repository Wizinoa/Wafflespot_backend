import mongoose, { Schema, Document } from "mongoose";

export interface IProduct extends Document {
    name: string;
    price: number;
    shopType: "Waffle" | "Cafe" | "Both";
    isActive: boolean;
}

const productSchema = new Schema<IProduct>(
    {
        name: { type: String, required: true },
        price: { type: Number, required: true },
        shopType: { type: String, enum: ["Waffle", "Cafe", "Both"], required: true },
        isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
);

export const Product = mongoose.model<IProduct>("Product", productSchema);
