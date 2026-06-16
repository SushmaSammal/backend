import { User } from "../../Models/auth/user-model.js";
import bcrypt from "bcrypt";


const signUpApi = async(req,res)=>{
try{
const userdata = req.body;
if(userdata.name=== "" || userdata.email === "" || userdata.passward === ""){
  return res.status(422).json({message:"all input are requerd"});
}

const exintinguser = await User.findOne({email:userdata.email});
if(exintinguser){
  return res.status(409).json({message:"email is already in used"});
}


const hashPassword = await bcrypt.hash(userdata.password,10);

const newUser = new User({
  name:userdata.name,
  email:userdata.email,
  address:userdata.address,
  password:hashPassword,
  
});

await newUser.save();
return  res.status(201).json({
message:"new user has been registerd",
user:newUser
 });

}catch(error){
  return res.status(500).json({message:"internal server error"});
}
 
}

export default signUpApi;