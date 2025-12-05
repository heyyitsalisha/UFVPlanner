import { Course, CompletedCourse } from "../types";

// build dependency graph from prerequisites
function buildDependencyGraph(courses: Course[]): Map<string, string[]> {
  const graph = new Map<string, string[]>();
  
  courses.forEach(course => {
    const courseKey = `${course.subject} ${course.course_number}`;
    graph.set(courseKey, []);
    
    if (course.prerequisites) {
      // parse prereqs - handle AND logic (split by "and" or ",")
      const prereqStr = course.prerequisites.toLowerCase();
      
      if (prereqStr.includes(" or ")) {
        // for OR, we'll just take the first option to simplify
        // in real implementation, this should be smarter
        const firstOption = course.prerequisites.split(/\s+or\s+/i)[0].trim();
        const match = firstOption.match(/([A-Z]+)\s+(\d+)/);
        if (match) {
          graph.get(courseKey)?.push(`${match[1]} ${match[2]}`);
        }
      } else {
        // AND logic
        const prereqs = course.prerequisites.split(/\s+and\s+|,/i);
        prereqs.forEach(p => {
          const match = p.match(/([A-Z]+)\s+(\d+)/);
          if (match) {
            graph.get(courseKey)?.push(`${match[1]} ${match[2]}`);
          }
        });
      }
    }
  });
  
  return graph;
}

// topological sort using DFS
export function topologicalSort(courses: Course[], completed: CompletedCourse[]): Course[] {
  const graph = buildDependencyGraph(courses);
  const visited = new Set<string>();
  const addedToResult = new Set<string>();
  const result: Course[] = [];
  const completedSet = new Set(completed.map(c => `${c.subject} ${c.course_number}`));
  
  // DFS to visit prerequisites first
  function dfs(courseKey: string) {
    if (visited.has(courseKey) || completedSet.has(courseKey)) return;
    visited.add(courseKey);
    
    // visit prerequisites first
    const deps = graph.get(courseKey) || [];
    deps.forEach(dep => dfs(dep));
    
    // only add course once
    if (!addedToResult.has(courseKey) && !completedSet.has(courseKey)) {
      const course = courses.find(c => `${c.subject} ${c.course_number}` === courseKey);
      if (course) {
        result.push(course);
        addedToResult.add(courseKey);
      }
    }
  }
  
  // start DFS from each course
  courses.forEach(course => {
    const key = `${course.subject} ${course.course_number}`;
    dfs(key);
  });
  
  return result;
}

// check if a course can be taken in a given semester based on prerequisites
export function canTakeCourse(
  course: Course, 
  takenCourses: Set<string>, 
  completed: CompletedCourse[]
): boolean {
  if (!course.prerequisites) return true;
  
  const prereqStr = course.prerequisites.toLowerCase();
  
  // handle OR logic
  if (prereqStr.includes(" or ")) {
    const options = course.prerequisites.split(/\s+or\s+/i);
    return options.some(opt => {
      const match = opt.match(/([A-Z]+)\s+(\d+)/);
      if (!match) return false;
      const prereqKey = `${match[1]} ${match[2]}`;
      return takenCourses.has(prereqKey) || completed.some(c => 
        c.subject === match[1] && c.course_number === match[2]
      );
    });
  }
  
  // handle AND logic
  const prereqs = course.prerequisites.split(/\s+and\s+|,/i);
  return prereqs.every(p => {
    const match = p.match(/([A-Z]+)\s+(\d+)/);
    if (!match) return true;
    const prereqKey = `${match[1]} ${match[2]}`;
    return takenCourses.has(prereqKey) || completed.some(c => 
      c.subject === match[1] && c.course_number === match[2]
    );
  });
}
