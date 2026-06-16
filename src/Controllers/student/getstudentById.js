import { Student } from "../../Models/student/student-schema.js";

const getstudentById = async(req,res)=>{
    

        try {
           const {id} = req.params;
           console.log(id);
           
           const studentDetails = await Student.findById(id);
           console.log("student details: ",studentDetails);
           
           if(!studentDetails){
          return res.status(404).json({
            message :"student is not found",
            status : 404
          })
}

      return res.status(200).json({
        message : "student is not found",
        status : 200,
        student : studentDetails,
      })    
        } catch (error) {
            return res.status(500).json({
                message:"INTERNAL SERVER ERROR",
                status :500
            })
        }
    }
;

export default getstudentById;