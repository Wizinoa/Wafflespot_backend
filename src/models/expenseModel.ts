import mongoose, { Schema, Document } from "mongoose";

export interface IExpense extends Document {
    description: string;
    amount: number;
    category: string; // e.g., Rent, Electricity, Salaries, Misc
    branchId: mongoose.Types.ObjectId;
    date: Date;
}

const expenseSchema = new Schema<IExpense>(
    {
        description: { type: String, required: true },
        amount: { type: Number, required: true },
        category: { type: String, required: true },
        branchId: { type: Schema.Types.ObjectId, ref: "Branch", required: true },
        date: { type: Date, default: Date.now },
    },
    { timestamps: true }
);

export const Expense = mongoose.model<IExpense>("Expense", expenseSchema);
