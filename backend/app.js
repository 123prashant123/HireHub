import express from "express";
import authRoutes from "./routes/authRoutes.js";

const app = express();   //The express() function creates an Express application instance.

app.use(express.json());   


// Authentication routes
app.use("/api/auth", authRoutes);


app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "HireHub API is running"
    });
});

export default app;