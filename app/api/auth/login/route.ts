import { NextRequest, NextResponse } from "next/server";

type LoginType = {
    username: String,
    password: String
}

export async function POST(req: NextRequest){
    const body : LoginType = await req.json()

    return NextResponse.json({
        message: "You little shit",
        username: body.username,
        password: body.password
    })
}