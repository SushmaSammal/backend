import mongoose from "mongoose";


const connectdb = async()=>{
   try {
    await mongoose.connect("mongodb://sushmasammal_db_user:12312322@ac-aez44es-shard-00-00.dwijn59.mongodb.net:27017,ac-aez44es-shard-00-01.dwijn59.mongodb.net:27017,ac-aez44es-shard-00-02.dwijn59.mongodb.net:27017/?ssl=true&replicaSet=atlas-px7f2f-shard-0&authSource=admin&appName=Cluster0");
    console.log("data is connecting succesfully");
    
   }

   catch(error) {
     console.error("error",error)
   }
}

export default connectdb;


//sushmasammal_db_user:12312322//