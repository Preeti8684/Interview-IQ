import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/connectDb.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import authRouter from "./routes/auth.route.js"; // Fixed: Added the missing import
import userRouter from "./routes/user.route.js";
import interviewRouter from "./routes/interview.route.js"
import paymentRouter from "./routes/payment.route.js";

dotenv.config();

const app = express();

// Updated CORS: Removed trailing slash and ensured credentials are true
app.use(cors({
    origin: "http://localhost:5173", 
    credentials: true
}));

const PORT = process.env.PORT || 8000; 

// Connect to Database
connectDb();
app.use(express.json());
app.use(cookieParser());


app.use("/api/auth", authRouter);
app.use("/api/user", userRouter)
app.use("/api/interview" , interviewRouter)
app.use("/api/payment" , paymentRouter)


// Start the Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});