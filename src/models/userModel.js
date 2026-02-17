import mongoose from "mongoose"


const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"name is requiered"]
    },
    age:{
        type:Number,
        required:[true,"age is required"]
    }
},{
    timestamps:true
})

const User=mongoose.models.User || mongoose.model("User",userSchema)

export default User;