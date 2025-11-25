import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
      <h1 className="text-4xl font-bold mb-6">Reactor AI Operating System</h1>
      <div className="flex space-x-4">
        <Link href="/login" className="btn">Login</Link>
        <Link href="/dashboard" className="btn">Dashboard</Link>
      </div>
    </div>
  );
}