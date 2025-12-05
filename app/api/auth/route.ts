import {NextRequest,NextResponse} from "next/server";
import {getStudentByEmail} from "@/lib/queries";
export async function POST(req: NextRequest) {
  const {email,password} = await req.json();
  const student = getStudentByEmail(email);
  if(student && student.password===password) {
    return NextResponse.json({success:true,student});
  }
  return NextResponse.json({error:"Invalid credentials"},{status:401});
}
