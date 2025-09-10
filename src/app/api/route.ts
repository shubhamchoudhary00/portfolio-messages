import axios from "axios";
import { NextResponse } from "next/server";

const API_URL=process.env.BASE_URL

export async function GET() {
    try{
        const res=await axios.get(`${API_URL}`);
        const {data}=res;
        return NextResponse.json(data);
    }catch(error){
        return NextResponse.json(error)
    }
}