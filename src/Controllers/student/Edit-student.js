import { Student } from "../../Models/student/student-schema.js";

const EditStudent = async (req,res)=> {



    try {
          const userdata = req.body;
          const _id = userdata._id;
          const students = await Student.findByIdAndUpdate(_id,userdata,{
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

export default EditStudent;