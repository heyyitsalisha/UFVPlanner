import Link from "next/link";
export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{background:"#006747"}}>
      <div className="card max-w-md w-full text-center">
        <h1 className="text-3xl font-bold mb-4">UFV Program Planner</h1>
        <p className="mb-6 text-gray-600">Plan your courses efficiently</p>
        <Link href="/login" className="inline-block px-6 py-3 rounded" style={{background:"#006747",color:"white"}}>Sign In with UFV Account</Link>
      </div>
    </div>
  );
}
