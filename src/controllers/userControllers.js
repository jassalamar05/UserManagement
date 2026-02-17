import { connectDB } from "@/lib/db";
import User from "@/models/userModel"


export const createUser=async(body)=>{
    try{

        await connectDB()

        const {name,age}=body;


        const res=await User.create({
           name,age:Number(age)
        })

        return{
            status:201,
            success:true,
            message:"user crated successfully",
            data:res
        }
    }catch(err){
        console.log("err",err)
        return{
            status:500,
            success:false,
            message:"something went wrong"
        }
    }
}


//get 

export const getUser=async()=>{
    try{
        await connectDB()

        const rest=await User.find()

        return{
            status:201,
            success:true,
            message:"user getting",
            data:rest
        }
    }catch(err){
        console.log("err",err)
        return{
            status:500,
            success:false,
            message:"something went wrong"
        }
    }
}


// update

export const updateUser=async(id,body)=>{
    try{
        await connectDB()

        const res=await User.findByIdAndUpdate(
            id,
            body,
            {  returnDocument: "after"} 
        )

        if(!res){
            return{
                success:false,
                message:"User not Found",
                status:404
            }
        }

        return{
            success:true,
            data:res,
            message:"updated successfully"
        }
    }catch(err){
        console.log("err",err)

        return{
            success:false,
            message:"something went wrong",
            status:500
        }
    }
}


export const deleteUser=async(req ,{params})=>{
    try{
        await connectDB();

        const{id}=await params;

        const user=await User.findByIdAndDelete(id)

            return Response.json({
            success: true,
            data: user,
            });
        } catch (error) {
            return Response.json(
            { success: false, message: "Delete failed" },
            { status: 500 }
            );
        }
        };