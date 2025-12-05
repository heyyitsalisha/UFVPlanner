"use client";
import {useEffect,useState} from "react";
import {useRouter} from "next/navigation";
import Link from "next/link";
export default function Dashboard() {
  const router = useRouter();
  const [student,setStudent]=useState<any>(null);
  const [loading,setLoading]=useState(true);
  useEffect(()=>{
    const email = localStorage.getItem("userEmail");
    if(!email) {router.push("/login"); return;}
    fetch(`/api/student?email=${email}`).then(r=>r.json()).then(data=>{setStudent(data);setLoading(false);}).catch(()=>setLoading(false));
  },[router]);
  if(loading) return <div className="min-h-screen flex items-center justify-center" style={{background:"#006747"}}><div className="card"><p className="text-lg">Loading your profile...</p></div></div>;
  if(!student) return <div className="min-h-screen flex items-center justify-center" style={{background:"#006747"}}><div className="card"><p className="text-red-600">Error loading profile</p></div></div>;
  return (
    <div className="min-h-screen" style={{background:"#006747"}}>
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold" style={{background:"#006747"}}>UFV</div>
            <div>
              <h1 className="text-xl font-bold" style={{color:"#006747"}}>University Program Planner</h1>
              <p className="text-xs text-gray-600">Course Planning System</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-semibold">{student.name}</p>
            <p className="text-sm text-gray-600">{student.student_id}</p>
          </div>
        </div>
      </nav>
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="card mb-8">
          <h2 className="text-3xl font-bold mb-6">Welcome back, {student.name}!</h2>
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
              <p className="text-sm text-gray-600 mb-1">Major</p>
              <p className="text-xl font-bold" style={{color:"#006747"}}>{student.major}</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
              <p className="text-sm text-gray-600 mb-1">Current Semester</p>
              <p className="text-xl font-bold text-blue-700">Semester {student.current_semester}</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg border border-purple-200">
              <p className="text-sm text-gray-600 mb-1">Completed Courses</p>
              <p className="text-xl font-bold text-purple-700">{student.completed?.length || 0}</p>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg border border-orange-200">
              <p className="text-sm text-gray-600 mb-1">Student ID</p>
              <p className="text-xl font-bold text-orange-700">{student.student_id}</p>
            </div>
          </div>
          <div className="border-t pt-6">
            <h3 className="text-2xl font-bold mb-6">What would you like to plan?</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <Link href="/plan" className="group bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-green-700 hover:shadow-xl transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center text-white text-2xl" style={{background:"#006747"}}>📅</div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold mb-2 group-hover:text-green-700">Upcoming Semester Schedule</h4>
                    <p className="text-gray-600 mb-4">Generate a conflict-free timetable for your next semester with specific class times and sections</p>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>✓ Specific time slots and rooms</li>
                      <li>✓ Avoid time conflicts</li>
                      <li>✓ Block unavailable times</li>
                      <li>✓ Add/remove courses manually</li>
                    </ul>
                  </div>
                </div>
              </Link>
              <Link href="/roadmap" className="group bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-green-700 hover:shadow-xl transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center text-white text-2xl" style={{background:"#006747"}}>🎓</div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold mb-2 group-hover:text-green-700">Full Degree Roadmap</h4>
                    <p className="text-gray-600 mb-4">Plan your entire degree path semester-by-semester until graduation</p>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>✓ Multi-semester planning</li>
                      <li>✓ Drag & drop to rearrange</li>
                      <li>✓ Prerequisite validation</li>
                      <li>✓ Graduation timeline</li>
                    </ul>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
        <div className="text-center">
          <button onClick={()=>{localStorage.removeItem("userEmail");router.push("/login");}} className="text-white hover:underline">Sign Out</button>
        </div>
      </div>
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="grid md:grid-cols-3 gap-6 text-sm text-gray-600">
            <div>
              <h4 className="font-bold mb-2" style={{color:"#006747"}}>Support</h4>
              <p>Email: advising@ufv.ca</p>
              <p>Phone: 604-504-7441</p>
            </div>
            <div>
              <h4 className="font-bold mb-2" style={{color:"#006747"}}>Resources</h4>
              <p>Academic Calendar</p>
              <p>Course Descriptions</p>
            </div>
            <div>
              <h4 className="font-bold mb-2" style={{color:"#006747"}}>About</h4>
              <p>UFV Program Planner v1.0</p>
              <p>© 2025 University of the Fraser Valley</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
