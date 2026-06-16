import { NextResponse } from "next/server";

export async function GET(request){
    const searchParam= request.nextUrl.searchParams;
    const query=searchParam.get("query");
    return NextResponse.json({message:query},{status:200})
}