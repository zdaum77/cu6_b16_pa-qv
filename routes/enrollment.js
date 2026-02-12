/*
    instruction: This file defines the routes for managing course enrollments.
    - `GET /enrollments?course=xxx`: Get all enrollments for a specific course
    - `POST /enrollments`: Create a new enrollment for a course
*/
const express = require("express");
const enrollmentController = require("../controllers/enrollment");
const router = express.Router();

router.get("/", enrollmentController.getEnrollmentByCourse);
router.post("/", enrollmentController.createEnrollment);

module.exports = router;
