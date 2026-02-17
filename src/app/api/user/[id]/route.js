const { updateUser, deleteUser } = require("@/controllers/userControllers")

export async  function PUT(req,{params}){

    const{ id }=await params;

    const body=await req.json()

    const result=await updateUser(id,body)

    return Response.json(result,{status:result.status})

}



export async function DELETE(req,{params}){
    return deleteUser(req,{params})
}