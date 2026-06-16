import express from 'express';
// import mongoose, {model, Schema} from 'mongoose';
import connectdb from './Config/dbConfig.js';
import cors from "cors";
import authRouter from './Routes/auth/authRoutes.js';
import bookRoutes from './Routes/book/bookRoute.js'; 
import studentesRoutes from './Routes/students/studentRoutes.js';  
import paymentRouter from '../src/Routes/payment/payment-route.js';
import dotenv from "dotenv";
import deleteStudent from './Controllers/student/deleteStudent.js';
dotenv.config();



const port = 9000;
const app = express();      
app.use(cors());
app.use(express.json());



// app.get("/",(req,re
// s)=>{
    //     res.send("hellow diya");
    // })
    
    connectdb();
    
    app.use('/auth', authRouter);
    app.use('/book',bookRoutes);
    app.use('/student',studentesRoutes);
    app.use('/payment',paymentRouter);


app.listen(port,()=>{
    console.log("server is runnig at http://localhost:9000");   
});






