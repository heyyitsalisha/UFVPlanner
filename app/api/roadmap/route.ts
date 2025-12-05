import {NextRequest,NextResponse} from "next/server";
import {getStudentByEmail,getCompletedCourses,getAllCourses,getProgramRequirements} from "@/lib/queries";
import {topologicalSort, canTakeCourse} from "@/lib/algorithms/roadmap";
import {getDb} from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const {email,workload} = await req.json();
    
    const db = getDb();
    const student = getStudentByEmail(email);
    if(!student) return NextResponse.json({error:"Student not found"},{status:404});
    
    const completed = getCompletedCourses(email);
    const allCourses = getAllCourses();
    
    // get program requirements
    const programReq = getProgramRequirements(student.major);
    if(!programReq) return NextResponse.json({error:"Program requirements not found"},{status:404});
    
    const requiredCourses = programReq.required_courses.split(",").map((c:string)=>c.trim());
    
    // find remaining required courses
    const remaining:any[] = [];
    for(const rc of requiredCourses) {
      const [subj,num] = rc.split(" ");
      const course = allCourses.find(c=>c.subject===subj&&c.course_number===num);
      if(course && !completed.some(cc=>cc.subject===subj&&cc.course_number===num)) {
        remaining.push(course);
      }
    }
    
    // sort courses by prerequisites
    const sortedCourses = topologicalSort(remaining, completed);
    
    // add electives to fill credits
    const completedCredits = completed.reduce((sum, c) => {
      const course = allCourses.find(ac => ac.subject === c.subject && ac.course_number === c.course_number);
      return sum + (course?.credits || 3);
    }, 0);
    
    const requiredCredits = sortedCourses.reduce((sum,c)=>sum+c.credits,0);
    const remainingCredits = (programReq.total_credits || 120) - completedCredits - requiredCredits;
    const electivesNeeded = Math.max(0, Math.ceil(remainingCredits / 3));
    
    // add electives from available subjects
    const electiveSubjects = ["PSYC","HIST","PHIL","ECON","GEOG","ART","MUS","THTR","SOCI","ANTH"];
    const electives = allCourses.filter(c=>electiveSubjects.includes(c.subject) && 
      !completed.some(cc=>cc.subject===c.subject&&cc.course_number===c.course_number));
    
    for(let i=0; i<electivesNeeded && i<electives.length; i++) {
      sortedCourses.push(electives[i]);
    }
    
    // create semester schedule
    const semesters:any[] = [];
    let current = student.current_semester + 1;
    const seasons = ["Fall","Winter","Summer"];
    const currentYear = 2025;
    const takenSoFar = new Set(completed.map(c => `${c.subject} ${c.course_number}`));
    
    let courseIndex = 0;
    let attempts = 0;
    const maxAttempts = 20;
    
    while(courseIndex < sortedCourses.length && attempts < maxAttempts) {
      attempts++;
      const semesterIdx = current - 1;
      const season = seasons[semesterIdx % 3];
      const year = currentYear + Math.floor(semesterIdx / 3);
      const isProjected = current > student.current_semester + 4;
      
      const semesterCourses:any[] = [];
      let semesterCredits = 0;
      let addedThisSemester = false;
      
      // add courses to this semester
      for(let i = courseIndex; i < sortedCourses.length && semesterCourses.length < workload; i++) {
        const course = sortedCourses[i];

        // skip if already scheduled
        if(takenSoFar.has(`${course.subject} ${course.course_number}`)) {
        continue;
        }
        
        // check prerequisites
        if(!canTakeCourse(course, takenSoFar, completed)) {
          continue;
        }
        
        // check semester availability
        const availability = db.prepare("SELECT * FROM course_availability WHERE subject = ? AND course_number = ?")
          .get(course.subject,course.course_number) as any;
        
        let offered = true;
        if(availability) {
          if(season==="Fall") offered = availability.fall;
          else if(season==="Winter") offered = availability.winter;
          else if(season==="Summer") offered = availability.summer;
        }
        
        if(offered && semesterCredits + course.credits <= 20) {
          semesterCourses.push(course);
          semesterCredits += course.credits;
          takenSoFar.add(`${course.subject} ${course.course_number}`);
          
          // track as scheduled
          if(i === courseIndex) {
            courseIndex++;
            addedThisSemester = true;
          }
        }
      }
      
      if(semesterCourses.length > 0) {
        semesters.push({
          semesterNumber:current,
          semesterName:`${season} ${year}`,
          year,
          courses:semesterCourses,
          totalCredits:semesterCredits,
          isProjected
        });
      }
      
      current++;
      
      // if stuck, move to next course
      if(!addedThisSemester && courseIndex < sortedCourses.length) {
        courseIndex++;
      }
      
      // max 12 semesters
      if(semesters.length >= 12) break;
    }
    
    // calculate expected graduation
    const totalPlannedCredits = completedCredits + semesters.reduce((sum, s) => sum + s.totalCredits, 0);
    const expectedGraduation = semesters.length > 0 ? semesters[semesters.length - 1].semesterName : "TBD";
    
    return NextResponse.json({
      semesters,
      summary: {
        completedCredits,
        plannedCredits: semesters.reduce((sum, s) => sum + s.totalCredits, 0),
        totalCredits: totalPlannedCredits,
        requiredCredits: programReq.total_credits || 120,
        expectedGraduation
      }
    });
  } catch(e:any) {
    console.error("Roadmap generation error:", e);
    return NextResponse.json({error:e.message},{status:500});
  }
}

