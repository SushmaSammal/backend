import { User } from "../../Models/auth/user-model.js";
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken';

const signInApi = async (req, res) => {
  try {
 
const userData = req.body;
console.log(req.body);

 // frontend data validation part for missing input fields
 
 if (
   userData.name === "" ||
   userData.email === "" ||
   userData.password === ""
 ){
  return res.status(422).json({
    message: "All fields are required",
    status: 422,
  })
 };
 const existingUser = await User.findOne({email:userData.email});
//  console.log(existingUser);
 
    // if user is not exist in database
    if (!existingUser){
      return res.status(404).json({
        message: `User not found with this email: ${userData.email}`,
        status : 404
      });
    }
    //if user exit in db//
    const passwordValidate = await bcrypt.compare(userData.password,existingUser.password);
    // console.log(passwordValidate);
    
    if(!passwordValidate){
      return res.status(401).json({
        message: "invalid credentials",
        status:401
        
      })
    }
    const token = jwt.sign(
      {
        userId:existingUser._id,
        name:existingUser.name,
        email:existingUser.email,
        
      },
      "DWA1234567", //its work like a key//
      {
        expiresIn:'1d'
      }
    );
    console.log(token);
    

    return res.status(200).json({
      status:200,
      message:"login successfull",
      token,
      user:{
        userId:existingUser._id,
        name:existingUser.name,
        email:existingUser.email,
      },
    })
    // if user exist in data base//
   
   } catch(error){
    console.log("internal server error")
   return res. status(500).json({
    message: "internal server error"})
    }
  };


  
export default signInApi ;


