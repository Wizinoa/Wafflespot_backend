import mongoose from "mongoose";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import { USERSCHEMA } from "./src/models/userModel";
import { connectDB } from "./src/config/db";

dotenv.config();

const seedUsers = async () => {
    try {
        await connectDB();

        // Clear existing users
        await USERSCHEMA.deleteMany({});

        const hashedPassword = await bcrypt.hash("admin", 10);
        const wafflePassword = await bcrypt.hash("waffle", 10);
        const cafePassword = await bcrypt.hash("cafe", 10);

        const users = [
            {
                name: "System Admin",
                email: "admin@shopos.com",
                password: hashedPassword,
                role: "admin",
                shopName: "Central Hub",
            },
            {
                name: "Waffle Manager",
                email: "waffle@shopos.com",
                password: wafflePassword,
                role: "waffle",
                shopName: "Waffle Shop",
            },
            {
                name: "Cafe Manager",
                email: "cafe@shopos.com",
                password: cafePassword,
                role: "cafe",
                shopName: "Cafe Shop",
            },
        ];

        await USERSCHEMA.insertMany(users);
        console.log("Users seeded successfully");
        process.exit(0);
    } catch (error) {
        console.error("Seeding error:", error);
        process.exit(1);
    }
};

seedUsers();
