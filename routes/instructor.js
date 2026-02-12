/*
    instruction: setup the routes for the instructor entity according to the following requirements:
    - `GET /instructors`: List all instructors
    - `GET /instructors/:id`: Get a specific instructor by its id
    - `POST /instructors`: Add a new instructor
    - `PUT /instructors/:id`: Update an instructor
    - `DELETE /instructors/:id`: Delete an instructor
*/

const express = require("express");

const router = express.Router();
const instructorController = require("../controllers/instructor");

router.get("/:id", instructorController.getInstructor);
router.get("/", instructorController.getInstructors);
router.post("/", instructorController.AddNewInstructor);
router.put("/:id", instructorController.updateInstructor);
router.delete("/:id", instructorController.deleteInstructor);
module.exports = router;
