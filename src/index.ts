import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectDB } from "./config/db";
import authRouter from "./routes/authRoute";
import dashboardRouter from "./routes/dashboardRoute";
import stockRouter from "./routes/stockRoute";
import productRouter from "./routes/productRoute";
import stockUpdateRouter from "./routes/stockUpdateRoute";
import billRouter from "./routes/billRoute";

dotenv.config();
const app = express();
app.use(
  cors({
    origin: [
      "https://waffles.wizinoa.com",
      // "https://admin.waffles.wizinoa.com",
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:5175"
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"]
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// connectCloudinary();

app.use("/api/v1", authRouter)
app.use("/api/v1", dashboardRouter)
app.use("/api/v1", stockRouter)
app.use("/api/v1", productRouter)
app.use("/api/v1", stockUpdateRouter)
app.use("/api/v1", billRouter)

app.get("/", (req, res) => {
    res.send("API Running Successfully");
});

const PORT = process.env.PORT || 5120;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});
