import express from "express";

import {
    applyForJob,
    getMyApplications,
    getJobApplications,
    updateApplicationStatus,
    getAllReceivedApplications
} from "../controllers/applicationController.js";

import {protect,authorizeRoles} from "../middleware/authMiddleware.js";

const router = express.Router();

// Jobseeker routes

router.post(
    "/:jobId",
    protect,
    authorizeRoles("jobseeker"),
    applyForJob
);

router.get(
    "/me",
    protect,
    authorizeRoles("jobseeker"),
    getMyApplications
);

// Recruiter routes

router.get(
    "/job/:jobId",
    protect,
    authorizeRoles("recruiter"),
    getJobApplications
);

router.patch(
    "/:id/status",
    protect,
    authorizeRoles("recruiter"),
    updateApplicationStatus
);

export default router;