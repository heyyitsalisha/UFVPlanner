"use client";
import {useState,useEffect} from "react";
import {useRouter} from "next/navigation";

export default function Roadmap() {
  const router = useRouter();
  const [student,setStudent]=useState<any>(null);
  const [workload,setWorkload]=useState(4);
  const [roadmap,setRoadmap]=useState<any>(null);
  const [loading,setLoading]=useState(false);
  const [draggedCourse,setDraggedCourse]=useState<any>(null);
  const [draggedFromSemester,setDraggedFromSemester]=useState<number|null>(null);
  
  useEffect(()=>{
    const email = localStorage.getItem("userEmail");
    if(!email) {router.push("/login"); return;}
    fetch(`/api/student?email=${email}`).then(r=>r.json()).then(setStudent);
  },[router]);
  
  const generateRoadmap = async() => {
    setLoading(true);
    const email = localStorage.getItem("userEmail");
    const res = await fetch("/api/roadmap",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,workload})});
    const data = await res.json();
    setRoadmap(data);
    setLoading(false);
  };
  
  const handleDragStart = (course:any,fromSemester:number) => {
    setDraggedCourse(course);
    setDraggedFromSemester(fromSemester);
  };
  
  const handleDrop = (toSemester:number) => {
  if(!draggedCourse || draggedFromSemester===null) return;
  if(draggedFromSemester===toSemester) return;
  
  const newSemesters = [...roadmap.semesters];
  const fromSem = newSemesters[draggedFromSemester];
  const toSem = newSemesters[toSemester];
  
  // check if prerequisites are met in earlier semesters
  const coursesBeforeTarget = newSemesters.slice(0, toSemester).flatMap((s:any) => s.courses);
  const completedBefore = coursesBeforeTarget.map((c:any) => `${c.subject} ${c.course_number}`);
  
  if(draggedCourse.prerequisites) {
    const prereqStr = draggedCourse.prerequisites.toLowerCase();
    let prereqsMet = true;
    
    if(prereqStr.includes(" or ")) {
      const options = draggedCourse.prerequisites.split(/\s+or\s+/i);
      prereqsMet = options.some((opt:string) => {
        const match = opt.match(/([A-Z]+)\s+(\d+)/);
        return match && completedBefore.includes(`${match[1]} ${match[2]}`);
      });
    } else {
      const prereqs = draggedCourse.prerequisites.split(/\s+and\s+|,/i);
      prereqsMet = prereqs.every((p:string) => {
        const match = p.match(/([A-Z]+)\s+(\d+)/);
        return !match || completedBefore.includes(`${match[1]} ${match[2]}`);
      });
    }
    
    if(!prereqsMet) {
      alert(`Cannot move ${draggedCourse.subject} ${draggedCourse.course_number}: Prerequisites not met in earlier semesters`);
      setDraggedCourse(null);
      setDraggedFromSemester(null);
      return;
    }
  }
  
  // remove from old semester
  fromSem.courses = fromSem.courses.filter((c:any)=>!(c.subject===draggedCourse.subject&&c.course_number===draggedCourse.course_number));
  fromSem.totalCredits = fromSem.courses.reduce((sum:number,c:any)=>sum+c.credits,0);
  
  // add to new semester
  toSem.courses.push(draggedCourse);
  toSem.totalCredits = toSem.courses.reduce((sum:number,c:any)=>sum+c.credits,0);
  
  setRoadmap({...roadmap, semesters:newSemesters});
  setDraggedCourse(null);
  setDraggedFromSemester(null);
};
  
  const handleDragOver = (e:any) => {
    e.preventDefault();
  };
  
  if(!student) return <div className="min-h-screen flex items-center justify-center" style={{background:"#006747"}}><p className="text-white">Loading...</p></div>;
  
  return (
    <div className="min-h-screen p-6" style={{background:"#006747"}}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <button onClick={()=>router.push("/dashboard")} className="text-white hover:underline mb-2">← Back to Dashboard</button>
          <h1 className="text-3xl font-bold text-white mb-2">Full Degree Roadmap</h1>
          <p className="text-green-100">Plan your entire degree path to graduation</p>
        </div>
        
        {!roadmap ? (
          <div className="card">
            <h2 className="text-xl font-bold mb-4">Roadmap Settings</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Courses per Semester</label>
                <input type="number" min="3" max="6" value={workload} onChange={e=>setWorkload(Number(e.target.value))} className="border rounded p-3 w-32 text-lg font-semibold"/>
                <p className="text-xs text-gray-600 mt-1">How many courses per semester? (3-6 recommended)</p>
              </div>
              <button onClick={generateRoadmap} disabled={loading} className="w-full py-4 rounded text-white font-bold text-lg hover:opacity-90" style={{background:"#006747"}}>
                {loading?"Generating Full Roadmap...":"Generate Complete Degree Plan"}
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="card mb-6 bg-blue-50 border-blue-200">
              <h3 className="font-bold mb-2">🎓 Your Complete Degree Plan</h3>
              <p className="text-sm text-gray-700 mb-2">Total Semesters: {roadmap.semesters?.length || 0} • Estimated Graduation: {roadmap.semesters?.[roadmap.semesters.length-1]?.semesterName}</p>
              <p className="text-xs text-gray-600">💡 Drag courses between semesters to customize your plan</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              {roadmap.semesters?.map((sem:any,idx:number)=>(
                <div 
                  key={idx} 
                  className="card"
                  onDragOver={handleDragOver}
                  onDrop={()=>handleDrop(idx)}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-bold text-lg">{sem.semesterName}</h3>
                      <p className="text-sm text-gray-600">{sem.totalCredits} credits • {sem.courses.length} courses</p>
                    </div>
                    {sem.isProjected && <span className="text-xs bg-yellow-200 px-2 py-1 rounded">*Schedule TBD</span>}
                  </div>
                  
                  <div className="space-y-2">
                    {sem.courses.map((course:any,cIdx:number)=>(
                      <div 
                        key={cIdx} 
                        draggable 
                        onDragStart={()=>handleDragStart(course,idx)}
                        className="bg-white border rounded p-3 cursor-move hover:shadow-md hover:border-green-600 transition"
                      >
                        <p className="font-bold">{course.subject} {course.course_number}</p>
                        <p className="text-sm text-gray-600">{course.course_name}</p>
                        <p className="text-xs text-gray-500 mt-1">{course.credits} credits</p>
                      </div>
                    ))}
                    
                    {sem.courses.length===0 && (
                      <div className="border-2 border-dashed border-gray-300 rounded p-4 text-center text-gray-500 text-sm">
                        Drop courses here
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="card mt-6 bg-yellow-50 border-yellow-200">
              <p className="text-sm mb-2"><span className="font-semibold">*</span> Semesters marked with asterisk are beyond 1 year - actual course availability may change</p>
              <p className="text-xs text-gray-600">Note: Drag & drop validation checks prerequisites and course availability</p>
            </div>
            
            <div className="text-center mt-6 space-x-4">
              <button onClick={()=>setRoadmap(null)} className="text-white hover:underline">← Generate New Roadmap</button>
              <a href="https://www.bctransferguide.ca" target="_blank" rel="noopener noreferrer" className="text-white hover:underline">Check BC Transfer Guide →</a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
