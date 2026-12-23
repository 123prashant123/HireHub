import express from "express";

import {createJob,getAllJobs,getJobById,updateJob,deleteJob,getMyJobs} from "../controllers/jobController.js";

import {protect,authorizeRoles} from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getAllJobs);

// Protected recruiter route
router.get("/me", protect, authorizeRoles("recruiter"), getMyJobs);

// Public dynamic route
router.get("/:id", getJobById);

// Protected recruiter routes
router.post("/", protect, authorizeRoles("recruiter"), createJob);

router.patch("/:id", protect, authorizeRoles("recruiter"), updateJob);

router.delete("/:id", protect, authorizeRoles("recruiter"), deleteJob);

export default router;