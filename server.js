const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const courseRoute = require('./routes/course');
const instructorRoute = require('./routes/instructor');
const enrollmentRoute = require('./routes/enrollment');

const app = express();
const port = 5123;

app.use(express.json());

// instruction: setup cors
app.use(cors())
// instruction: setup MongoDB Connection
const mongoDBURL = process.env.MONGODB_URL || 'mongodb://127.0.0.1:27017/retake';

const connectDB = async () => {
  try {
    // The connect() method returns a promise
    await mongoose.connect(mongoDBURL);
    console.log('MongoDB Connection Successful');
  } catch (err) {
    console.error('MongoDB Connection Error:', err.message);
    // Exit process with failure
    process.exit(1);
  }
};

module.exports = connectDB;

connectDB();
// instruction: setup routes

app.get("/", (req, res) => {
    res.send("Good luck with the exam!");
});

app.use("/instructors", instructorRoute)
app.use("/courses", courseRoute)
app.use("/enrollments", enrollmentRoute)


// Server listening
app.listen(port, () => console.log(`Server started on port ${port}`));
