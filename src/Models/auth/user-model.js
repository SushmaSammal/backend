import { model, Schema } from "mongoose";

//schema degine//
const userschema = new Schema({
    name:String,
    email:String,
    password:String,
});
export const User = model ("user",userschema);


//mvc// model veiw controler/