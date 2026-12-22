import mongoose from "mongoose";
import Job from "../models/job.js";

export const createJob = async (req, res) => {
    try {
        const {
            title,
            description,
            company,
            location,
            salary,
            jobType,
            experience,
            skills
        } = req.body || {};

        // Validate required string fields
        const requiredFields = [
            title, description, company,
            location, jobType, experience
        ];

        if (requiredFields.some(
            field => typeof field !== "string" || !field.trim()
        )) {
            return res.status(400).json({
                success: false,
                message: "All required fields must be provided"
            });
        }

        // Validate salary
        if (typeof salary !== "number" ||
            !Number.isFinite(salary) || salary < 0) {
            return res.status(400).json({
                success: false,
                message: "Salary must be a non-negative number"
            });
        }

        // Validate skills
        if (skills !== undefined &&
            (!Array.isArray(skills) ||
            skills.some(skill =>
                typeof skill !== "string" || !skill.trim()
            ))) {
            return res.status(400).json({
                success: false,
                message: "Skills must be an array of non-empty strings"
            });
        }

        // Create job
        const job = await Job.create({
            title,
            description,
            company,
            location,
            salary,
            jobType,
            experience,
            skills,
            createdBy: req.user._id
        });

        return res.status(201).json({
            success: true,
            message: "Job created successfully",
            job
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        console.error("Create Job Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};



export const getAllJobs = async (req, res) => {
    try {
        const jobs = await Job.find()
            .populate("createdBy", "name")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: jobs.length,
            jobs
        });

    } catch (error) {
        console.error("Get All Jobs Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};



export const getJobById = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate job ID
        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid job ID"
            });
        }

        // Find job by ID
        const job = await Job.findById(id)
            .populate("createdBy", "name");

        // Check whether job exists
        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        return res.status(200).json({
            success: true,
            job
        });

    } catch (error) {
        console.error("Get Job Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


export const updateJob = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate job ID
        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid job ID"
            });
        }

        // Find the job
        const job = await Job.findById(id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        // Verify job ownership
        if (job.createdBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "You can only update your own jobs"
            });
        }

        // Define allowed fields
        const allowedFields = [
            "title",
            "description",
            "company",
            "location",
            "salary",
            "jobType",
            "experience",
            "skills"
        ];

        const updates = Object.keys(req.body || {});

        // Validate update fields
        if (
            updates.length === 0 ||
            updates.some(field => !allowedFields.includes(field))
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid update fields"
            });
        }

        // Validate and apply updates
        for (const field of updates) {
            const value = req.body[field];

            if (field === "salary") {
                if (typeof value !== "number" ||
                    !Number.isFinite(value) || value < 0) {
                    return res.status(400).json({
                        success: false,
                        message: "Invalid salary"
                    });
                }
            } else if (field === "skills") {
                if (!Array.isArray(value) ||
                    value.some(skill =>
                        typeof skill !== "string" || !skill.trim()
                    )) {
                    return res.status(400).json({
                        success: false,
                        message: "Invalid skills"
                    });
                }
            } else if (typeof value !== "string" || !value.trim()) {
                return res.status(400).json({
                    success: false,
                    message: `Invalid ${field}`
                });
            }

            job[field] = value;
        }

        await job.save();

        return res.status(200).json({
            success: true,
            message: "Job updated successfully",
            job
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        console.error("Update Job Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


export const deleteJob = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate job ID
        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid job ID"
            });
        }

        // Find the job
        const job = await Job.findById(id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        // Verify job ownership
        if (job.createdBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "You can only delete your own jobs"
            });
        }

        // Delete the job
        await job.deleteOne();

        return res.status(200).json({
            success: true,
            message: "Job deleted successfully"
        });

    } catch (error) {
        console.error("Delete Job Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};