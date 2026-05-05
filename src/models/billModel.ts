import mongoose, { Schema, Document } from "mongoose";

interface IBillItem {
    productId: mongoose.Types.ObjectId;
    name: string;
    quantity: number;
    price: number;
    subTotal: number;
}

export interface IBill extends Document {
    billNumber: string;
    customerName?: string;
    customerPhone?: string;
    items: IBillItem[];
    subTotal: number;
    taxAmount: number;
    discount: number;
    totalAmount: number;
    paymentMode: "CASH" | "UPI" | "CARD";
    shopType: "Waffle" | "Cafe" | "Both";
    branch?: string;
    createdBy: mongoose.Types.ObjectId;
}

const billSchema = new Schema<IBill>(
    {
        billNumber: { type: String, required: true, unique: true },
        customerName: { type: String },
        customerPhone: { type: String },
        items: [
            {
                productId: { type: Schema.Types.ObjectId, ref: "Product" },
                name: { type: String, required: true },
                quantity: { type: Number, required: true },
                price: { type: Number, required: true },
                subTotal: { type: Number, required: true },
            },
        ],
        subTotal: { type: Number, required: true },
        taxAmount: { type: Number, required: true },
        discount: { type: Number, default: 0 },
        totalAmount: { type: Number, required: true },
        paymentMode: { type: String, enum: ["CASH", "UPI", "CARD"], required: true },
        shopType: { type: String, enum: ["Waffle", "Cafe", "Both"], required: true },
        branch: { type: String },
        createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    },
    { timestamps: true }
);

// Index for reporting
billSchema.index({ createdAt: 1, shopType: 1 });

export const Bill = mongoose.model<IBill>("Bill", billSchema);
