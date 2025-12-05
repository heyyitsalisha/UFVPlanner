// lib/types.ts
// Type definitions for the planner

export interface Student {
  id: number;
  email: string;
  password: string;
  name: string;
  student_id: string;
  major: string;
  current_semester: number;
}

export interface Course {
  id?: number;
  subject: string;
  course_number: string;
  course_name: string;
  credits: number;
  description: string | null;
  prerequisites: string | null;
  department: string;
}

export interface Section {
  id: number;
  subject: string;
  course_number: string;
  section_number: string;
  semester: string;
  instructor: string | null;
  days: string;
  start_time: string;
  end_time: string;
  room: string | null;
  campus: string | null;
}

export interface CompletedCourse {
  id: number;
  student_email: string;
  subject: string;
  course_number: string;
  grade: string;
  semester: string;
}

export interface ProgramRequirement {
  id: number;
  program: string;
  required_courses: string;
  total_credits: number;
  elective_credits: number | null;
}

export interface CourseAvailability {
  id: number;
  subject: string;
  course_number: string;
  fall: boolean;
  winter: boolean;
  summer: boolean;
}

export interface ScheduleOption {
  courses: CourseWithSection[];
  totalCredits: number;
  hasConflicts: boolean;
}

export interface CourseWithSection {
  course: Course;
  section: Section;
}

export interface SemesterPlan {
  semesterNumber: number;
  semesterName: string;
  year: number;
  courses: Course[];
  totalCredits: number;
  isProjected: boolean;
}

export interface BlockedTime {
  day: string;
  startTime: string;
  endTime: string;
}

export interface PrerequisiteCheck {
  eligible: boolean;
  missingPrereqs: string[];
  gradeIssues: string[];
}
