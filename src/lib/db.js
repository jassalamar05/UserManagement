import mongoose from "mongoose";

// create a varibale connectDb() = jisnu assi call karr sakde a at api req,res kyoki Next js vich sadde route : folder rendering so that you can easily call the things up

export const connectDB=async()=>{
    if(mongoose.connections[0].readyState){
        console.log("Mongo Db is already connected")
        return;
    }

    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("mongo is created of new one")
    }catch(err){
        console.log("something went wrong for connecting your mongodB")
    }
}