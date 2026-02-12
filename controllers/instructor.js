/*
    instruction: setup the instructor controller with the following functions:
    - getInstructors - Retrieve all instructors
    - getInstructor - Retrieve a specific instructor
    - AddNewInstructor - Add a new instructor
    - updateInstructor - Update an instructor
    - deleteInstructor - Delete an instructor
*/

const Instructor = require("../models/instructor");

exports.getInstructors = async (req, res) => {
  try {
    const allInstructor = await Instructor.find({});
    res.json(allInstructor);
  } catch (err) {
    res.status(500).json(err);
  }
};

exports.getInstructor = async (req, res) => {
  try {
    const { id } = req.params;
    const allInstructor = await Instructor.findById(id);
    res.json(allInstructor);
  } catch (err) {
    res.status(500).json(err);
  }
};

exports.AddNewInstructor = async (req, res) => {
  const { name, expertise, email } = req.body;
  const instructor = new Instructor({
    name,
    expertise,
    email,
  });
  try {
    await instructor.save(); // Mongoose .save() method
    res.status(201).json(instructor); // Send back the created product
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateInstructor = async (req, res) => {
  const { name, expertise, email } = req.body;
  const { id } = req.params;
  const instructor = await Instructor.findByIdAndUpdate(
    id,
    {
      name,
      expertise,
      email,
    },
    { new: true },
  );
  try {
    res.status(200).json(instructor); // Send back the created product
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteInstructor = async (req, res) => {
  const { id } = req.params;
  const instructor = await Instructor.findByIdAndDelete(id, { new: true });
  try {
    res.status(200).json(instructor); // Send back the created product
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
