import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    role: "ADMIN" | "USER" | "BOTH";
    shopName?: string;
    isActive: boolean;
    branches: string[];
    category?: string;
    businessType?: string;
}

const userSchema = new Schema<IUser>(
    {
        name: { type: String, required: true },
        email: { type: String, unique: true, required: true },
        password: { type: String, required: true },
        role: {
            type: String,
            enum: ["ADMIN", "USER", "BOTH"],
            required: true,
        },
        shopName: {
            type: String,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
        branches: {
            type: [String],
            default: [],
        },
        category: { type: String },
        businessType: { type: String },
    },
    { timestamps: true }
);

export const USERSCHEMA = mongoose.model<IUser>("User", userSchema);