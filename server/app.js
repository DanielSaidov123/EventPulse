import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectDB } from "./config/db.js";
import login from './routes/authRoutes.js'
import event from './routes/eventRoutes.js'
dotenv.config();

const app = express();

// Middlewares
app.use(cors({
  origin: "http://localhost:5173", // חשוב! לא *
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

// Test route
app.get("/", (req, res) => {
  res.json({ message: "API is running" });
});

app.use("/", login)
app.use("/", event)
 
// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    connectDB()
  console.log(`Server running on port ${PORT}`);
});
