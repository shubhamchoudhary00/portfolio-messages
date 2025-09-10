import axios from "axios";
import { NextRequest, NextResponse } from "next/server";

const API_URL=process.env.BASE_URL

export async function POST(req:NextRequest) {
    try{
        const body=await req.json();
        const res=await axios.post(`${API_URL}/delete`,body);
        const {data}=res;
        return NextResponse.json(data);
    }catch(error){
        return NextResponse.json(error)
    }
}