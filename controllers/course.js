/*
    Instruction: setup the course controller with the following functions:
    - getCourses - Retrieve all courses (use `populate()` to get instructor details)
    - getCourse - Retrieve a specific course (use `populate()` to get instructor details)
    - AddNewCourse - Add a new course
    - updateCourse - Update a course
    - deleteCourse - Delete a course
*/

const Course = require("../models/course");

exports.getCourses = async (req, res) => {
    try {
        const page = Math.max(parseInt(req.query.page) || 1, 1);
        const limit = Math.max(parseInt(req.query.limit) || 10, 1);
        const skip = (page - 1) * limit;

        const sort = req.query.sort || "-title";

        const filter = {};
        if (req.query.category) filter.category = req.query.category;
        if (req.query.instructor) filter.instructor = req.query.instructor;


        const [course, total] = await Promise.all([Course.find(filter).populate("instructor").sort(sort).skip(skip).limit(limit), Course.countDocuments(filter)]);

        res.json({
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
            course,
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const allCourses = await Course.findById(id);
    res.json(allCourses);
  } catch (err) {
    res.status(500).json(err);
  }
};

exports.AddNewCourse = async (req, res) => {
  const { title, instructor, startDate, duration, category, description } =
    req.body;
  const course = new Course({
    title,
    instructor,
    startDate,
    duration,
    category,
    description,
  });

  try {
    await course.save(); // Mongoose .save() method
    res.status(201).json(course); // Send back the created product
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateCourse = async (req, res) => {
  const { title, instructor, startDate, duration, category, description } =
    req.body;
  const { id } = req.params;
  const course = await Course.findByIdAndUpdate(
    id,
    {
      title,
      instructor,
      startDate,
      duration,
      category,
      description,
    },
    { new: true },
  );
  try {
    res.status(200).json(course); // Send back the created product
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteCourse = async (req, res) => {
  const { id } = req.params;
  const course = await Course.findByIdAndDelete(id, { new: true });
  try {
    res.status(200).json(course); // Send back the created product
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
