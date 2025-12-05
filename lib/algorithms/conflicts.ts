import { Section, BlockedTime } from "../types";

// convert time string like "09:00" to minutes since midnight
function timeToMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

// parse day strings like "MWF" or "TuTh" into array of days
function parseDays(days: string): string[] {
  const map: any = {M: "Mon", Tu: "Tue", W: "Wed", Th: "Thu", F: "Fri"};
  const result: string[] = [];
  let i = 0;
  
  while (i < days.length) {
    // check for two-letter days first (Tu, Th)
    if (i + 1 < days.length && days.substr(i, 2) in map) {
      result.push(map[days.substr(i, 2)]);
      i += 2;
    } 
    // then single letter days (M, W, F)
    else if (days[i] in map) {
      result.push(map[days[i]]);
      i++;
    } 
    else {
      i++; // skip unknown chars
    }
  }
  
  return result;
}

// check if two time intervals overlap
function intervalsOverlap(start1: number, end1: number, start2: number, end2: number): boolean {
  // intervals overlap if one starts before the other ends
  return start1 < end2 && start2 < end1;
}

export function hasTimeConflict(sections: Section[], blocked: BlockedTime[]): boolean {
  // build list of all time intervals organized by day
  const intervals: any[] = [];
  
  // add course sections
  sections.forEach(s => {
    const days = parseDays(s.days);
    const start = timeToMinutes(s.start_time);
    const end = timeToMinutes(s.end_time);
    days.forEach(d => {
      intervals.push({
        day: d, 
        start, 
        end, 
        type: 'course',
        course: `${s.subject} ${s.course_number}`
      });
    });
  });
  
  // add blocked times
  blocked.forEach(b => {
    intervals.push({
      day: b.day, 
      start: timeToMinutes(b.startTime), 
      end: timeToMinutes(b.endTime),
      type: 'blocked'
    });
  });
  
  // sort by day then by start time for efficient checking
  intervals.sort((a, b) => {
    if (a.day !== b.day) return a.day.localeCompare(b.day);
    return a.start - b.start;
  });
  
  // check for overlaps (only need to check adjacent after sorting)
  for (let i = 0; i < intervals.length - 1; i++) {
    for (let j = i + 1; j < intervals.length; j++) {
      // different days = no conflict
      if (intervals[i].day !== intervals[j].day) break;
      
      // check if times overlap
      if (intervalsOverlap(intervals[i].start, intervals[i].end, intervals[j].start, intervals[j].end)) {
        // console.log("Conflict found:", intervals[i], "vs", intervals[j]);
        return true;
      }
    }
  }
  
  return false;
}

