import express from "express";

const app = express();   //The express() function creates an Express application instance.

app.use(express.json());   

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "HireHub API is running"
    });
});

export default app;