import {Router} from "express";
import AddNewStudent from "../../Controllers/student/add-student-api.js";
import getAllstudent from "../../Controllers/student/get-all-student-api.js";
import authmidilware from "../../midilware/authmidileware.js";
import getstudentById from "../../Controllers/student/getstudentById.js";
import EditStudent from "../../Controllers/student/Edit-student.js";
import deleteStudent from "../../Controllers/student/deleteStudent.js";
import viewallStudent from "../../Controllers/student/viewStudent.js";

const studentesRoutes = Router();
studentesRoutes.post("/add-new-student",authmidilware, AddNewStudent);
studentesRoutes.get("/get-all-student",authmidilware, getAllstudent);
studentesRoutes.delete("/delete-student/:id",authmidilware,deleteStudent);
studentesRoutes.get("/get-student/:id",authmidilware,getstudentById)
studentesRoutes.patch("/edit-student",authmidilware,EditStudent);
studentesRoutes.patch("/view-student/:id",authmidilware,viewallStudent);

export default studentesRoutes;
