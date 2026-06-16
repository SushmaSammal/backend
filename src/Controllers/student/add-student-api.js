import { Student } from "../../Models/student/student-schema.js";

const AddNewStudent = async (req, res) => {
    try {
        const studentData = req.body;

        // Validation
        if (
            !studentData.studentName ||
            !studentData.email ||
            !studentData.age||
            !studentData.card||
            !studentData.course||
            !studentData.gpa||
            !studentData.status

        ) {
            return res.status(422).json({
                message: "All fields are required"
            });
        }

        
        // Check existing email
        const existingStudent = await Student.findOne({
            email: studentData.email
        });

        if (existingStudent) {
            return res.status(409).json({
                message: `This email is already in use: ${studentData.email}`
            });
        }

        // Create new student
        const newStudent = new Student(studentData);

        await newStudent.save();

        return res.status(200).json({
            message: "Student has been registered successfully",
            status: 200 ,
            student: newStudent
        });

    } catch (error) {
        return res.status(500).json({
            message: "INTERNAL SERVER ERROR",
            status: 500
        });
    }
};

export default AddNewStudent;