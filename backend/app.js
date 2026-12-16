import express from "express";

const app = express();

app.use(express.json());   //The express() function creates an Express application instance.

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "HireHub API is running"
    });
});

export default app;