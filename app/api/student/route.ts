import {NextRequest,NextResponse} from "next/server";
import {getStudentByEmail,getCompletedCourses} from "@/lib/queries";
export async function GET(req: NextRequest) {
  const email = req.nextUrl.searchParams.get("email");
  if(!email) return NextResponse.json({error:"Email required"},{status:400});
  const student = getStudentByEmail(email);
  if(!student) return NextResponse.json({error:"Student not found"},{status:404});
  const completed = getCompletedCourses(email);
  return NextResponse.json({...student,completed});
}
