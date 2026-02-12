/*
    instruction: setup the course routes according to the following requirements:
    - `GET /courses`: List all courses with sorting, pagination and filtering
    - `GET /courses/:id`: Get a specific course by its id
    - `POST /courses`: Add a new course
    - `PUT /courses/:id`: Update a course
    - `DELETE /courses/:id`: Delete a course
*/

const express = require("express");
const courseController = require("../controllers/course");
const router = express.Router();

router.post("/", courseController.AddNewCourse);

router.get("/", courseController.getCourses);

router.get("/:id", courseController.getCourse);

router.put("/:id", courseController.updateCourse);

router.delete("/:id", courseController.deleteCourse);

module.exports = router;
