import { Student } from "../../Models/student/student-schema.js";

const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(id);
    const studentData = await Student.findByIdAndDelete(id);
    if (!studentData) {
      return res.status(404).json({
        message: "user is not found",
        status: 401,
      })
    }

    return res.status(200).json({
      message: "student has been delete succesfully ",
      status: 200,
    })

    console.log("student data", studentData);

  }
  catch (error) {
    console.log("error");

  }

}

export default deleteStudent;