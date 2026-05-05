import mongoose, { Schema, Document } from "mongoose";

export interface IBranch extends Document {
    name: string;
    location: string;
    gstNumber?: string;
    contactNumber?: string;
    isActive: boolean;
}

const branchSchema = new Schema<IBranch>(
    {
        name: { type: String, required: true },
        location: { type: String, required: true },
        gstNumber: { type: String },
        contactNumber: { type: String },
        isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
);

export const Branch = mongoose.model<IBranch>("Branch", branchSchema);
