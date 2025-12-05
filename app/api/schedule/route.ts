import {NextRequest,NextResponse} from "next/server";
import {getStudentByEmail,getCompletedCourses,getAllCourses,getSections} from "@/lib/queries";
import {getEligibleCourses} from "@/lib/algorithms/prerequisites";
import {generateSchedules, generateScheduleGreedy} from "@/lib/algorithms/scheduler";
import {getDb} from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const {email,workload,requestedCourses,includeElectives,interests,blockedTimes} = await req.json();
    
    const db = getDb();
    const student = getStudentByEmail(email);
    if(!student) return NextResponse.json({error:"Student not found"},{status:404});
    
    const completed = getCompletedCourses(email);
    const allCourses = getAllCourses();
    const eligible = getEligibleCourses(allCourses,completed);
    
    // get requested courses
    const requested = (requestedCourses || []).map((rc:string)=>{
      const [subj,num] = rc.split(" ");
      return allCourses.find(c=>c.subject===subj&&c.course_number===num);
    }).filter(Boolean);
    
    let selectedCourses = [...requested];
    
    // add required courses from program
    const programReq = db.prepare("SELECT * FROM program_requirements WHERE program = ?").get(student.major) as any;
    if(programReq) {
      const required = programReq.required_courses.split(",").map((c:string)=>c.trim());
      for(const req of required) {
        const [subj,num] = req.split(" ");
        const course = eligible.find(c=>c.subject===subj&&c.course_number===num);
        if(course && !selectedCourses.some(sc=>sc.subject===subj&&sc.course_number===num)) {
          selectedCourses.push(course);
          if(selectedCourses.length>=workload*2) break; // get extra candidates for backtracking
        }
      }
    }
    
    // add electives if requested
    if(includeElectives && selectedCourses.length<workload*2) {
      const electiveSubjects = ["PSYC","HIST","PHIL","ECON","GEOG","ART","MUS","THTR","SOCI","ANTH"];
      const electives = eligible.filter(c=>electiveSubjects.includes(c.subject));
      for(const elec of electives) {
        if(selectedCourses.length>=workload*2) break;
        if(!selectedCourses.some(sc=>sc.subject===elec.subject&&sc.course_number===elec.course_number)) {
          selectedCourses.push(elec);
        }
      }
    }
    
    // fill remaining with any eligible
    while(selectedCourses.length<workload*2 && eligible.length>0) {
      const next = eligible.find(c=>!selectedCourses.some(sc=>sc.subject===c.subject&&sc.course_number===c.course_number));
      if(!next) break;
      selectedCourses.push(next);
    }
    
    if(selectedCourses.length===0) {
      return NextResponse.json({
        error:"Cannot generate schedule - no eligible courses or prerequisites not met",
        bcTransferSuggestion:"You may need to take prerequisite courses. Check BC Transfer Guide for equivalent courses at other institutions."
      });
    }
    
    // get all sections for selected courses
    const sectionMap = new Map();
    const unavailableCourses: string[] = [];
    
    for(const course of selectedCourses) {
      const sections = getSections(course.subject,course.course_number,"Winter2025");
      const key = `${course.subject} ${course.course_number}`;
      if(sections.length > 0) {
        sectionMap.set(key, sections);
      } else {
        unavailableCourses.push(key);
      }
    }
    
    // filter out courses with no sections
    selectedCourses = selectedCourses.filter(c => {
      const key = `${c.subject} ${c.course_number}`;
      return sectionMap.has(key);
    });
    
    if(selectedCourses.length === 0) {
      return NextResponse.json({
        error:"No courses available this semester",
        bcTransferSuggestion: unavailableCourses.length > 0 
          ? `These courses are not offered: ${unavailableCourses.join(", ")}. Check BC Transfer Guide for equivalents.`
          : undefined
      });
    }
    
    // use backtracking to generate multiple valid schedules
    const scheduleOptions = generateSchedules(
      selectedCourses,
      sectionMap,
      workload,
      blockedTimes || [],
      10 // max 10 options
    );
    
    // if backtracking didn't find enough, add a greedy option
    if(scheduleOptions.length < 3) {
      const greedyOption = generateScheduleGreedy(selectedCourses, sectionMap, blockedTimes || []);
      if(greedyOption) {
        scheduleOptions.push(greedyOption);
      }
    }
    
    if(scheduleOptions.length === 0) {
      return NextResponse.json({
        error:"Could not generate valid schedule with these constraints. Try reducing workload or adjusting blocked times.",
        bcTransferSuggestion: unavailableCourses.length > 0 
          ? `Some required courses unavailable: ${unavailableCourses.join(", ")}`
          : undefined
      });
    }
    
    return NextResponse.json({
      schedules: scheduleOptions,
      unavailableCourses: unavailableCourses.length > 0 ? unavailableCourses : undefined
    });
  } catch(e:any) {
    console.error("Schedule generation error:", e);
    return NextResponse.json({error:e.message},{status:500});
  }
}

