"use client";
import {useState} from "react";
import {useRouter} from "next/navigation";
export default function Login() {
  const router = useRouter();
  const [email,setEmail]=useState("");
  const [pwd,setPwd]=useState("");
  const handleSubmit = async(e:any) => {
    e.preventDefault();
    const res = await fetch("/api/auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,password:pwd})});
    if(res.ok) {localStorage.setItem("userEmail",email); router.push("/dashboard");}
    else alert("Invalid login");
  };
  return (
    <div className="min-h-screen flex items-center justify-center" style={{background:"#006747"}}>
      <div className="card max-w-md w-full">
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-white text-2xl font-bold" style={{background:"#006747"}}>UFV</div>
          <h1 className="text-2xl font-bold mb-2">University Program Planner</h1>
          <p className="text-sm text-gray-600">Sign in with your UFV Microsoft Account</p>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded p-3 mb-4 text-xs">
          <p className="font-semibold mb-1">🔐 Microsoft SSO Integration (Production)</p>
          <p className="text-gray-700">In production, this would use Microsoft OAuth for UFV email authentication</p>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded p-3 mb-4">
          <p className="font-semibold text-sm mb-2">Demo Mode - Test Accounts:</p>
          <div className="text-xs space-y-1">
            <p>📧 alex.chen@ufv.ca / demo123</p>
            <p>📧 jordan.lee@ufv.ca / demo123</p>
            <p>📧 taylor.wong@ufv.ca / demo123</p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-1">UFV Email</label>
            <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="student@ufv.ca" className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-green-700" required/>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">Password</label>
            <input type="password" value={pwd} onChange={e=>setPwd(e.target.value)} placeholder="Password" className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-green-700" required/>
          </div>
          <button type="submit" className="w-full py-3 rounded text-white font-semibold hover:opacity-90 transition" style={{background:"#006747"}}>Sign In</button>
        </form>
      </div>
    </div>
  );
}
