import express from "express";

import {createJob,getAllJobs,getJobById,updateJob,deleteJob} from "../controllers/jobController.js";

import {protect,authorizeRoles} from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.get("/", getAllJobs);
router.get("/:id", getJobById);

// Protected recruiter routes
router.post("/", protect, authorizeRoles("recruiter"), createJob);

router.patch("/:id", protect, authorizeRoles("recruiter"), updateJob);

router.delete("/:id", protect, authorizeRoles("recruiter"), deleteJob);

export default router;