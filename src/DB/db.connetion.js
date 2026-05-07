
import mongoose from "mongoose";
import envConfig from "../config/env.config.js";


export const connectToDB=async()=>{
try{
    await mongoose.connect(envConfig.database.MONGO_URI)
    console.log("database connection established successfully");
    
}catch(err){
    console.log("connection with database failed",err)
}
}