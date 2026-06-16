import { Student } from "../../Models/student/student-schema.js";

const getAllstudent = async (req, res) => {

   try {
      const students = await Student.find().sort({createdAt: -1});

      if (students.length === 0) {
         return res.status(404).json({
            message: "Students not found",
            status: 404
         });
      }

      return res.status(200).json({
         message: "Students fetched successfully",
         status: 200,
         allStudents: students
      });

   } catch (error) {
      return res.status(500).json({
         message: "INTERNAL SERVER ERROR",
         status: 500,
         error: error.message
      });
   }
};

export default getAllstudent;