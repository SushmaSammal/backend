import{model,Schema}from "mongoose";
const studentSchema = new Schema({
    studentName :String,
    age:String,
    email:String,
    address:String,
    contact:String,
    password:String,
    phone:String,
    id:String, 
    student:String,
    name:String,
    status:String,
    gpa:String,
    card:String,
    course:String
},
{
    timestamps:true
}
);

export const Student = model("student",studentSchema);   