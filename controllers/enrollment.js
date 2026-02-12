/*
    instruction: setup the controller functions to handle course enrollments
    - getEnrollmentsByCourse - Retrieve all enrollments for a specific course (use `populate()` to get course details)
    - createEnrollment - Create a new enrollment for a course (ensure no duplicate enrollments for the same email and course)
*/
const Enrollment = require("../models/enrollment");

exports.getEnrollmentByCourse = async (req, res) => {
    try {
        const courseId = req.query.course; 

        if (!courseId) {
            return res.status(400).json({ error: "course query is required" });
        }

        const enroll = await Enrollment.find({ course: courseId }).populate("course");
        res.json(enroll);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.createEnrollment = async (req, res) => {
    try {
        const { course, name, email, phone, enrollmentDate } = req.body;

        if (!course || !name || !email || !phone || !enrollmentDate) {
            return res.status(400).json({ error: "course, name, email, phone, enrollment date are required" });
        }

        const exists = await Enrollment.findOne({ course, email });
        if (exists) {
            return res.status(400).json({ error: "This email is already registered for this course" });
        }

        const newEnroll = await Enrollment.create({
            course,
            name,
            email,
            phone,
            enrollmentDate
        });

        res.status(201).json(newEnroll);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
