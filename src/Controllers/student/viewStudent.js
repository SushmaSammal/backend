import { Student } from "../../Models/student/student-schema.js";


const viewallStudent = async (req,res)=> {

    try {
          const studentData = req.body;
          const_id = studentData._id;
          const students = await Student.findByIdAndUpdate(_id,studentData,{
          new:true,
          });
    
          if (!students) {
             return res.status(404).json({
                message: "Students not found",
                status: 404
             });
          }
    
          return res.status(200).json({
             message: "Students fetched successfully",
             status: 200,
             students: students,
          });
    
       } catch (error) {
          return res.status(500).json({
             message: "INTERNAL SERVER ERROR",
             status: 500,
             error: error.message
          });
       }
    };

export default viewallStudent;