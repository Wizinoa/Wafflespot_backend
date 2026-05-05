import { NextFunction, Request, Response } from "express";
import bcrypt from "bcrypt";
import { generateToken } from "../utills/helper";
import { USERSCHEMA } from "../models/userModel";

export const register = async (req: Request, res: Response) => {
    try {
        const {
            name,
            email,
            password,
            role,
            shopName,
            branches,
            category,
            businessType,
        } = req.body;

        const existingUser = await USERSCHEMA.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await USERSCHEMA.create({
            name,
            email,
            password: hashedPassword,
            role,
            shopName,
            branches,
            category,
            businessType,
        });

        res.status(201).json({
            message: "User created successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                shopName: user.shopName,
                branches: user.branches,
                category: user.category,
                businessType: user.businessType,
            },
        });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};


export const login = async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;

    try {
        const user = await USERSCHEMA.findOne({ email });

        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(
            String(password),
            String(user.password)
        );
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const token = generateToken(user._id.toString());

        res.json({
            token,
            user: {
                id: user._id,
                name: user.name,
                role: user.role,
                shopName: user.shopName,
                branches: user.branches,
                category: user.category,
                businessType: user.businessType,
            },
        });
    } catch (error) {
        console.log(error)
        next(error)
    }
};