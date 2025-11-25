import { useState } from 'react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <form className="flex flex-col space-y-2 w-64">
        <input type="email" placeholder="Email" className="p-2 border" value={email} onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" className="p-2 border" value={password} onChange={e => setPassword(e.target.value)} />
        <button className="btn" type="submit">Sign In</button>
      </form>
    </div>
  );
}