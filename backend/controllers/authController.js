import User from "../models/user.js";

export const registerUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body || {};

        // Validate required fields
        if (
            typeof name !== "string" || !name.trim() ||
            typeof email !== "string" || !email.trim() ||
            typeof password !== "string" || !password
        ) {
            return res.status(400).json({
                success: false,
                message: "Name, email and password are required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Validate email format
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({
                success: false,
                message: "Invalid email address"
            });
        }

        // Validate password
        if (
            password.length < 8 ||
            Buffer.byteLength(password, "utf8") > 72
        ) {
            return res.status(400).json({
                success: false,
                message: "Password must have at least 8 characters and at most 72 bytes"
            });
        }

        // Validate user role
        if (
            role !== undefined &&
            !["jobseeker", "recruiter"].includes(role)   //The includes() method checks whether the array contains the provided role.
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid user role"
            });
        }

        // Check whether the user already exists
        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email is already registered"
            });
        }

        // Create a new user
        const user = await User.create({
            name,
            email: normalizedEmail,
            password,
            role
        });

        // Send successful response
        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email is already registered"
            });
        }

        console.error("Registration error:", error.name);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};