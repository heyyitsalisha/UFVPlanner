import {NextRequest, NextResponse} from "next/server";
import {getStudentByEmail, getCompletedCourses, getAllCourses, getSections} from "@/lib/queries";
import {checkPrerequisites} from "@/lib/algorithms/prerequisites";

export async function POST(req: NextRequest) {
  try {
    const {email, courseCode} = await req.json();
    const [subject, courseNumber] = courseCode.split(" ");
    
    const student = getStudentByEmail(email);
    if(!student) return NextResponse.json({error: "Student not found"}, {status: 404});
    
    const allCourses = getAllCourses();
    const completed = getCompletedCourses(email);
    
    // check if course exists
    const course = allCourses.find(c => c.subject === subject && c.course_number === courseNumber);
    if(!course) {
      return NextResponse.json({exists: false, eligible: false, offered: false});
    }
    
    // check prerequisites
    const prereqCheck = checkPrerequisites(course, completed);
    if(!prereqCheck.eligible) {
      let reason = "Prerequisites not met";
      if(prereqCheck.missingPrereqs.length > 0) {
        reason = `Missing prerequisites: ${prereqCheck.missingPrereqs.join(", ")}`;
      }
      if(prereqCheck.gradeIssues.length > 0) {
        reason += `\nGrade requirements not met: ${prereqCheck.gradeIssues.join(", ")}`;
      }
      return NextResponse.json({exists: true, eligible: false, offered: false, reason});
    }
    
    // check if offered this semester
    const sections = getSections(subject, courseNumber, "Winter2025");
    if(sections.length === 0) {
      return NextResponse.json({exists: true, eligible: true, offered: false});
    }
    
    return NextResponse.json({exists: true, eligible: true, offered: true});
  } catch(e: any) {
    return NextResponse.json({error: e.message}, {status: 500});
  }
}