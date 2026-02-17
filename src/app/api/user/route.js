import { createUser, getUser } from "@/controllers/userControllers"


export async function POST(req){

    let body=await req.json()

    const result=await createUser(body)

    return Response.json(result,{status:result.status})
}



export async function GET(){

    const result=await getUser()

    return Response.json(result,{status:result.status})
}