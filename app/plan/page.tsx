"use client";
import {useState,useEffect} from "react";
import {useRouter} from "next/navigation";

export default function Plan() {
  const router = useRouter();
  const [student,setStudent]=useState<any>(null);
  const [workload,setWorkload]=useState(4);
  const [courses,setCourses]=useState<string[]>([]);
  const [subject,setSubject]=useState("COMP");
  const [number,setNumber]=useState("");
  const [includeElectives,setIncludeElectives]=useState(false);
  const [interests,setInterests]=useState<string[]>([]);
  const [blockedTimes,setBlockedTimes]=useState<any[]>([]);
  const [schedule,setSchedule]=useState<any>(null);
  const [loading,setLoading]=useState(false);
  const [selectedScheduleIdx,setSelectedScheduleIdx]=useState(0);
  
  useEffect(()=>{
    const email = localStorage.getItem("userEmail");
    if(!email) {router.push("/login"); return;}
    fetch(`/api/student?email=${email}`).then(r=>r.json()).then(setStudent);
  },[router]);
  
  const addCourse = async () => {
  if(!number) return;
  
  const courseCode = `${subject} ${number}`;
  if(courses.includes(courseCode)) {
    alert(`${courseCode} is already in your list`);
    return;
  }
  
  // check if course exists and prerequisites met
  const email = localStorage.getItem("userEmail");
  try {
    const res = await fetch(`/api/student/validate-course`, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({email, courseCode})
    });
    
    const data = await res.json();
    
    if(!data.exists) {
      alert(`Course ${courseCode} does not exist in the database.\nPlease check the course code.`);
      return;
    }
    
    if(!data.eligible) {
      alert(`Cannot add ${courseCode}:\n${data.reason || 'Prerequisites not met'}`);
      return;
    }
    
    if(!data.offered) {
      alert(`${courseCode} is not offered this semester (Winter 2025)`);
      return;
    }
    
    setCourses([...courses, courseCode]);
    setNumber("");
  } catch(e) {
    alert('Error validating course. Please try again.');
  }
};
  
  const removeCourse = (idx:number) => setCourses(courses.filter((_,i)=>i!==idx));
  
  const generateSchedule = async() => {
    setLoading(true);
    const email = localStorage.getItem("userEmail");
    const res = await fetch("/api/schedule",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({email,workload,requestedCourses:courses,includeElectives,interests,blockedTimes})
    });
    const data = await res.json();
    setSchedule(data);
    setSelectedScheduleIdx(0);
    setLoading(false);
  };
  
  // Add/remove courses from generated schedule
  const removeCourseFromSchedule = (courseToRemove:any) => {
    if(!schedule || !schedule.schedules || !schedule.schedules[selectedScheduleIdx]) return;
    const currentSchedule = schedule.schedules[selectedScheduleIdx];
    const newCourses = currentSchedule.courses.filter((c:any)=>!(c.course.subject===courseToRemove.subject&&c.course.course_number===courseToRemove.course_number));
    const newTotalCredits = newCourses.reduce((sum:number,c:any)=>sum+c.course.credits,0);
    
    const newSchedules = [...schedule.schedules];
    newSchedules[selectedScheduleIdx] = {
      courses:newCourses,
      totalCredits:newTotalCredits,
      hasConflicts:false
    };
    setSchedule({...schedule,schedules:newSchedules});
  };
  
  const addCourseToSchedule = async(courseCode:string) => {
    const [subj,num] = courseCode.split(" ");
    const email = localStorage.getItem("userEmail");
    
    // fetch course and section info
    const courseRes = await fetch(`/api/student?email=${email}`);
    const studentData = await courseRes.json();
    
    // for now, just add placeholder - proper implementation would fetch section
    alert(`Adding ${courseCode} - feature in progress. Please regenerate schedule with this course in "Add Specific Courses" section.`);
  };
  
  if(!student) return <div className="min-h-screen flex items-center justify-center" style={{background:"#006747"}}><p className="text-white">Loading...</p></div>;
  
  return (
    <div className="min-h-screen p-6" style={{background:"#006747"}}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <button onClick={()=>router.push("/dashboard")} className="text-white hover:underline mb-2">← Back to Dashboard</button>
          <h1 className="text-3xl font-bold text-white mb-2">Plan Upcoming Semester</h1>
          <p className="text-green-100">Generate a conflict-free schedule for Winter 2025</p>
        </div>
        
        <div className="card mb-6">
          <h2 className="text-xl font-bold mb-4">Schedule Settings</h2>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-2">Course Load (Number of courses, max 20 credits)</label>
              <input type="number" min="1" max="7" value={workload} onChange={e=>setWorkload(Number(e.target.value))} className="border rounded p-3 w-32 text-lg font-semibold"/>
              <p className="text-xs text-gray-600 mt-1">Most students take 4-5 courses per semester</p>
            </div>
            
            <div className="border-t pt-6">
              <label className="block text-sm font-semibold mb-2">Add Specific Courses (Optional)</label>
              <p className="text-xs text-gray-600 mb-3">Add courses you must/want to take this semester</p>
              <div className="flex gap-2 mb-3">
                <select value={subject} onChange={e=>setSubject(e.target.value)} className="border rounded p-3">
                  <option value="COMP">COMP</option>
                  <option value="MATH">MATH</option>
                  <option value="BIOL">BIOL</option>
                  <option value="CHEM">CHEM</option>
                  <option value="ENGL">ENGL</option>
                  <option value="PHYS">PHYS</option>
                  <option value="PSYC">PSYC</option>
                  <option value="HIST">HIST</option>
                  <option value="PHIL">PHIL</option>
                  <option value="ECON">ECON</option>
                </select>
                <input type="text" placeholder="256" value={number} onChange={e=>setNumber(e.target.value)} className="border rounded p-3 w-32" onKeyPress={e=>e.key==="Enter"&&addCourse()}/>
                <button onClick={addCourse} className="px-6 py-3 rounded text-white font-semibold hover:opacity-90" style={{background:"#006747"}}>Add Course</button>
              </div>
              {courses.length>0 && (
                <div className="space-y-2">
                  {courses.map((c,i)=>(
                    <div key={i} className="flex justify-between items-center bg-green-50 border border-green-200 rounded p-3">
                      <span className="font-semibold">{c}</span>
                      <button onClick={()=>removeCourse(i)} className="text-red-600 hover:text-red-800 font-bold">✕ Remove</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            <div className="border-t pt-6">
              <label className="flex items-center gap-2 mb-4">
                <input type="checkbox" checked={includeElectives} onChange={e=>setIncludeElectives(e.target.checked)} className="w-5 h-5"/>
                <span className="font-semibold">Include elective recommendations</span>
              </label>
              {includeElectives && (
                <div className="ml-6 space-y-2">
                  <p className="text-sm text-gray-600 mb-2">Select your interests (we'll recommend matching electives):</p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {["Psychology","History","Philosophy","Economics","Geography","Art","Music","Theatre","Sociology","Anthropology"].map(int=>(
                      <label key={int} className="flex items-center gap-2 p-2 border rounded hover:bg-gray-50 cursor-pointer">
                        <input type="checkbox" checked={interests.includes(int)} onChange={e=>{
                          if(e.target.checked) setInterests([...interests,int]);
                          else setInterests(interests.filter(i=>i!==int));
                        }} className="w-4 h-4"/>
                        <span className="text-sm">{int}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <div className="border-t pt-6">
              <label className="block text-sm font-semibold mb-2">Block Times <span className="text-gray-600 font-normal">(Times you're NOT available - work, commitments, etc.)</span></label>
              <div className="flex gap-2 flex-wrap">
                <select className="border rounded p-2" id="blockDay">
                  <option value="Mon">Monday</option>
                  <option value="Tue">Tuesday</option>
                  <option value="Wed">Wednesday</option>
                  <option value="Thu">Thursday</option>
                  <option value="Fri">Friday</option>
                </select>
                <input type="time" id="blockStart" className="border rounded p-2" defaultValue="09:00"/>
                <input type="time" id="blockEnd" className="border rounded p-2" defaultValue="10:00"/>
                <button onClick={()=>{
                  const day=(document.getElementById("blockDay") as any).value;
                  const start=(document.getElementById("blockStart") as any).value;
                  const end=(document.getElementById("blockEnd") as any).value;
                  if(start&&end) setBlockedTimes([...blockedTimes,{day,startTime:start,endTime:end}]);
                }} className="px-4 py-2 border rounded hover:bg-gray-100 font-semibold">+ Add Block</button>
              </div>
              {blockedTimes.length>0 && (
                <div className="mt-3 space-y-2">
                  <p className="text-xs text-gray-600 font-semibold">Blocked times (schedule will avoid these):</p>
                  {blockedTimes.map((bt,i)=>(
                    <div key={i} className="flex justify-between items-center bg-red-50 border border-red-200 rounded p-2 text-sm">
                      <span><strong>{bt.day}</strong> {bt.startTime} - {bt.endTime}</span>
                      <button onClick={()=>setBlockedTimes(blockedTimes.filter((_,idx)=>idx!==i))} className="text-red-600 font-bold">✕</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            <button onClick={generateSchedule} disabled={loading} className="w-full py-4 rounded text-white font-bold text-lg hover:opacity-90 transition disabled:opacity-50" style={{background:"#006747"}}>
              {loading?"Generating Smart Schedule...":"🎯 Generate Schedule Options"}
            </button>
          </div>
        </div>
        
        {schedule && schedule.error && (
          <div className="card bg-red-50 border-red-200">
            <h3 className="font-bold text-red-800 mb-2">⚠️ Unable to Generate Schedule</h3>
            <p className="text-red-700 mb-4">{schedule.error}</p>
            {schedule.bcTransferSuggestion && (
              <div className="bg-yellow-50 border border-yellow-300 rounded p-4">
                <p className="font-semibold mb-2">💡 Suggestion:</p>
                <p className="mb-3 text-sm">{schedule.bcTransferSuggestion}</p>
                <a href="https://www.bctransferguide.ca" target="_blank" rel="noopener noreferrer" className="inline-block px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700 font-semibold text-sm">Visit BC Transfer Guide →</a>
              </div>
            )}
          </div>
        )}
        
        {schedule && schedule.schedules && schedule.schedules.length>0 && (
          <div className="card">
            <h2 className="text-2xl font-bold mb-4">✅ Generated Schedules ({schedule.schedules.length} options)</h2>
            
            {schedule.schedules.length>1 && (
              <div className="mb-4 flex gap-2">
                {schedule.schedules.map((_:any,idx:number)=>(
                  <button key={idx} onClick={()=>setSelectedScheduleIdx(idx)} className={`px-4 py-2 rounded font-semibold ${selectedScheduleIdx===idx?'bg-green-700 text-white':'bg-gray-200'}`}>
                    Option {idx+1}
                  </button>
                ))}
              </div>
            )}
            
            {schedule.schedules[selectedScheduleIdx] && (
              <div className="mb-6 pb-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-lg">Schedule Option {selectedScheduleIdx+1}</h3>
                  <span className="text-sm text-gray-600">{schedule.schedules[selectedScheduleIdx].totalCredits} total credits • {schedule.schedules[selectedScheduleIdx].courses.length} courses</span>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  {schedule.schedules[selectedScheduleIdx].courses.map((c:any,i:number)=>(
                    <div key={i} className="border rounded p-4 bg-white hover:shadow-md transition">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-bold text-lg">{c.course.subject} {c.course.course_number}</p>
                          <p className="text-sm text-gray-700">{c.course.course_name}</p>
                        </div>
                        <button onClick={()=>removeCourseFromSchedule(c.course)} className="text-red-600 hover:text-red-800 text-sm font-semibold">✕ Remove</button>
                      </div>
                      <div className="text-xs text-gray-600 mt-2 space-y-1">
                        <p><strong>Section:</strong> {c.section.section_number}</p>
                        <p><strong>Time:</strong> {c.section.days} {c.section.start_time}-{c.section.end_time}</p>
                        <p><strong>Room:</strong> {c.section.room} ({c.section.campus})</p>
                        <p><strong>Instructor:</strong> {c.section.instructor}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                {schedule.schedules[selectedScheduleIdx].hasConflicts && (
                  <div className="bg-yellow-50 border border-yellow-300 rounded p-3 mb-4">
                    <p className="text-sm font-semibold text-yellow-800">⚠️ This schedule has time conflicts or overlaps with your blocked times</p>
                  </div>
                )}
                
                <div className="border-t pt-4">
                  <button onClick={()=>setSchedule(null)} className="px-6 py-3 border rounded hover:bg-gray-100 font-semibold">← Back to Settings</button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
