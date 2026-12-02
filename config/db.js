import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const conncetDB=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log("MongoDB connected successfully");
        
    }catch(error){
        console.log("Database connection error:",error.message);
        process.exit(1)
    }
}

export default conncetDB;