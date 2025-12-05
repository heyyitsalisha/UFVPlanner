import { Course, Section, BlockedTime, ScheduleOption, CourseWithSection } from "../types";
import { hasTimeConflict } from "./conflicts";

// generate multiple valid schedule options using backtracking
export function generateSchedules(
  courses: Course[],
  allSections: Map<string, Section[]>, // key: "SUBJ NUM"
  workload: number,
  blockedTimes: BlockedTime[] = [],
  maxOptions: number = 10
): ScheduleOption[] {
  const results: ScheduleOption[] = [];
  
  // backtracking function
  function backtrack(currentSchedule: CourseWithSection[], courseIndex: number) {
    // base case: we have enough courses
    if (currentSchedule.length === workload) {
      // check total credits (max 20)
      const totalCredits = currentSchedule.reduce((sum, cs) => sum + cs.course.credits, 0);
      if (totalCredits <= 20) {
        results.push({
          courses: [...currentSchedule],
          totalCredits,
          hasConflicts: false // already checked during backtracking
        });
      }
      return;
    }
    
    // stop if we have enough options
    if (results.length >= maxOptions) return;
    
    // try each remaining course
    for (let i = courseIndex; i < courses.length; i++) {
      const course = courses[i];
      const courseKey = `${course.subject} ${course.course_number}`;
      const sections = allSections.get(courseKey) || [];
      
      if (sections.length === 0) continue; // course not offered this semester
      
      // try each section of this course
      for (const section of sections) {
        const newSchedule = [...currentSchedule, { course, section }];
        
        // check for time conflicts
        const sectionList = newSchedule.map(cs => cs.section);
        if (!hasTimeConflict(sectionList, blockedTimes)) {
          // no conflict, continue backtracking
          backtrack(newSchedule, i + 1);
          
          // stop early if we have enough
          if (results.length >= maxOptions) return;
        }
      }
    }
  }
  
  // start backtracking
  backtrack([], 0);
  
  return results;
}

// simpler greedy approach if backtracking is too slow
export function generateScheduleGreedy(
  courses: Course[],
  allSections: Map<string, Section[]>,
  blockedTimes: BlockedTime[] = []
): ScheduleOption | null {
  const schedule: CourseWithSection[] = [];
  let totalCredits = 0;
  
  for (const course of courses) {
    if (totalCredits >= 20) break;
    
    const courseKey = `${course.subject} ${course.course_number}`;
    const sections = allSections.get(courseKey) || [];
    
    // try to find a section without conflicts
    let foundSection: Section | null = null;
    for (const section of sections) {
      const testSchedule = [...schedule, { course, section }];
      const testSections = testSchedule.map(cs => cs.section);
      
      if (!hasTimeConflict(testSections, blockedTimes)) {
        foundSection = section;
        break;
      }
    }
    
    if (foundSection) {
      schedule.push({ course, section: foundSection });
      totalCredits += course.credits;
    }
  }
  
  if (schedule.length === 0) return null;
  
  return {
    courses: schedule,
    totalCredits,
    hasConflicts: false
  };
}
