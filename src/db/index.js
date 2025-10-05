import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connection = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB database");
    }

    catch(error){
        console.error("Error while connecting to database", error);
        process.exit(1);
    }
};

export default connection;


