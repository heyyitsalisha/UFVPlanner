// lib/queries.ts
// Database query helpers

import { getDb } from "./db";
import { Student, Course, Section, CompletedCourse } from "./types";

// get student by email
export function getStudentByEmail(email: string): Student | null {
  const db = getDb();
  return db.prepare("SELECT * FROM students WHERE email = ?").get(email) as Student | null;
}

// get all courses
export function getAllCourses(): Course[] {
  const db = getDb();
  return db.prepare("SELECT * FROM courses ORDER BY subject, course_number").all() as Course[];
}

// get course by subject and number
export function getCourse(subject: string, courseNumber: string): Course | null {
  const db = getDb();
  return db.prepare("SELECT * FROM courses WHERE subject = ? AND course_number = ?").get(subject, courseNumber) as Course | null;
}

// get completed courses for student
export function getCompletedCourses(email: string): CompletedCourse[] {
  const db = getDb();
  return db.prepare("SELECT * FROM completed_courses WHERE student_email = ?").all(email) as CompletedCourse[];
}

// get sections for a course in specific semester
export function getSections(subject: string, courseNumber: string, semester: string): Section[] {
  const db = getDb();
  return db.prepare("SELECT * FROM sections WHERE subject = ? AND course_number = ? AND semester = ?").all(subject, courseNumber, semester) as Section[];
}

// get all sections for a semester
export function getAllSectionsForSemester(semester: string): Section[] {
  const db = getDb();
  return db.prepare("SELECT * FROM sections WHERE semester = ?").all(semester) as Section[];
}

// check if course is available in semester
export function isCourseAvailable(subject: string, courseNumber: string, semester: string): boolean {
  const db = getDb();
  const availability = db.prepare("SELECT * FROM course_availability WHERE subject = ? AND course_number = ?").get(subject, courseNumber) as any;
  
  if (!availability) return true; // assume available if not specified
  
  const season = semester.toLowerCase();
  if (season.includes("fall")) return availability.fall;
  if (season.includes("winter")) return availability.winter;
  if (season.includes("summer")) return availability.summer;
  
  return true;
}

// get program requirements
export function getProgramRequirements(program: string) {
  const db = getDb();
  return db.prepare("SELECT * FROM program_requirements WHERE program = ?").get(program);
}
