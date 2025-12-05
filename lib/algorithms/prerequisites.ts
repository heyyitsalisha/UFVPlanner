import { Course, CompletedCourse, PrerequisiteCheck } from "../types";

// grade values for comparison
const GRADES: any = {"A+":4.33,"A":4,"A-":3.67,"B+":3.33,"B":3,"B-":2.67,"C+":2.33,"C":2,"C-":1.67,"D":1,"F":0};

// parse grade requirements from prereq strings like "COMP 100 with C+"
function parseMinGrade(prereqStr: string): {course: string, minGrade: number} {
  const gradeMatch = prereqStr.match(/with ([A-F][+-]?)/i);
  const minGrade = gradeMatch ? (GRADES[gradeMatch[1]] || 2.33) : 2.33; // default C+ = 2.33
  const courseMatch = prereqStr.match(/([A-Z]+)\s+(\d+)/);
  const course = courseMatch ? `${courseMatch[1]} ${courseMatch[2]}` : prereqStr.trim();
  return {course, minGrade};
}

// check if student has completed a course with sufficient grade
function hasCourse(courseStr: string, minGrade: number, completed: CompletedCourse[]): boolean {
  const [subj, num] = courseStr.split(" ");
  const taken = completed.find(c => c.subject === subj && c.course_number === num);
  if (!taken) return false;
  const studentGrade = GRADES[taken.grade] || 0;
  return studentGrade >= minGrade;
}

export function checkPrerequisites(course: Course, completed: CompletedCourse[]): PrerequisiteCheck {
  if (!course.prerequisites || course.prerequisites.trim() === "") {
    return {eligible: true, missingPrereqs: [], gradeIssues: []};
  }
  
  const prereqStr = course.prerequisites.toLowerCase();
  const missing: string[] = [];
  const issues: string[] = [];
  
  // handle OR logic - split by "or"
  if (prereqStr.includes(" or ")) {
    const orGroups = course.prerequisites.split(/\s+or\s+/i).map(s => s.trim());
    let anyMet = false;
    
    for (const group of orGroups) {
      // check if this OR option is met
      const {course: courseCode, minGrade} = parseMinGrade(group);
      if (hasCourse(courseCode, minGrade, completed)) {
        anyMet = true;
        break;
      }
    }
    
    if (!anyMet) {
      missing.push(`One of: ${course.prerequisites}`);
    }
  }
  // handle AND logic - split by "and" or ","
  else {
    const andGroups = course.prerequisites.split(/\s+and\s+|,/i).map(s => s.trim());
    
    for (const group of andGroups) {
      const {course: courseCode, minGrade} = parseMinGrade(group);
      const [subj, num] = courseCode.split(" ");
      const taken = completed.find(c => c.subject === subj && c.course_number === num);
      
      if (!taken) {
        missing.push(courseCode);
      } else {
        const studentGrade = GRADES[taken.grade] || 0;
        if (studentGrade < minGrade) {
          // find the grade string that matches minGrade
          const minGradeStr = Object.keys(GRADES).find(k => GRADES[k] === minGrade) || "C+";
          issues.push(`${courseCode} (need ${minGradeStr}, got ${taken.grade})`);
        }
      }
    }
  }
  
  return {
    eligible: missing.length === 0 && issues.length === 0,
    missingPrereqs: missing,
    gradeIssues: issues
  };
}

export function getEligibleCourses(all: Course[], completed: CompletedCourse[]): Course[] {
  const done = completed.map(c => `${c.subject} ${c.course_number}`);
  return all.filter(course => {
    // don't include already completed courses
    if (done.includes(`${course.subject} ${course.course_number}`)) return false;
    // check prereqs
    return checkPrerequisites(course, completed).eligible;
  });
}

