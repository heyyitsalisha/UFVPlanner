// lib/db.ts
// Database connection

import Database from "better-sqlite3";
import path from "path";

const dbPath = path.join(process.cwd(), "data", "planner.db");

let db: Database.Database | null = null;

// get db connection
export function getDb() {
  if (!db) {
    db = new Database(dbPath);
    db.pragma("journal_mode = WAL");
  }
  return db;
}

// initialize database tables
export function initDb() {
  const db = getDb();

  // students
  db.exec(`
    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      name TEXT NOT NULL,
      student_id TEXT NOT NULL,
      major TEXT NOT NULL,
      current_semester INTEGER NOT NULL
    )
  `);

  // courses
  db.exec(`
    CREATE TABLE IF NOT EXISTS courses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      subject TEXT NOT NULL,
      course_number TEXT NOT NULL,
      course_name TEXT NOT NULL,
      credits INTEGER NOT NULL,
      description TEXT,
      prerequisites TEXT,
      department TEXT NOT NULL
    )
  `);

  // sections
  db.exec(`
    CREATE TABLE IF NOT EXISTS sections (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      subject TEXT NOT NULL,
      course_number TEXT NOT NULL,
      section_number TEXT NOT NULL,
      semester TEXT NOT NULL,
      instructor TEXT,
      days TEXT NOT NULL,
      start_time TEXT NOT NULL,
      end_time TEXT NOT NULL,
      room TEXT,
      campus TEXT
    )
  `);

  // completed courses
  db.exec(`
    CREATE TABLE IF NOT EXISTS completed_courses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      student_email TEXT NOT NULL,
      subject TEXT NOT NULL,
      course_number TEXT NOT NULL,
      grade TEXT NOT NULL,
      semester TEXT NOT NULL,
      FOREIGN KEY (student_email) REFERENCES students(email)
    )
  `);

  // program requirements
  db.exec(`
    CREATE TABLE IF NOT EXISTS program_requirements (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      program TEXT NOT NULL,
      required_courses TEXT NOT NULL,
      total_credits INTEGER NOT NULL,
      elective_credits INTEGER
    )
  `);

  // course availability by semester
  db.exec(`
    CREATE TABLE IF NOT EXISTS course_availability (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      subject TEXT NOT NULL,
      course_number TEXT NOT NULL,
      fall BOOLEAN DEFAULT 1,
      winter BOOLEAN DEFAULT 1,
      summer BOOLEAN DEFAULT 0
    )
  `);

  console.log("Database tables created");
}
