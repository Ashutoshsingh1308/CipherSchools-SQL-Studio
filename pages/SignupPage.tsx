
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const SignupPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (await signup(name, email, pass)) {
      navigate('/');
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center bg-[#0f172a] p-4">
      <div className="w-full max-w-sm bg-slate-800 border border-slate-700 p-8 rounded-2xl shadow-xl">
        <h2 className="text-2xl font-bold text-white mb-2 text-center">Create Account</h2>
        <p className="text-slate-400 text-sm mb-6 text-center">Start your journey today</p>

        <form onSubmit={handleSignup} className="space-y-4">
          <input 
            type="text" placeholder="Ashutosh" required 
            className="w-full bg-slate-900 border border-slate-700 text-white p-3 rounded-lg outline-none focus:border-blue-500"
            value={name} onChange={e => setName(e.target.value)}
          />
          <input 
            type="email" placeholder="ashutosh@gmail.com" required 
            className="w-full bg-slate-900 border border-slate-700 text-white p-3 rounded-lg outline-none focus:border-blue-500"
            value={email} onChange={e => setEmail(e.target.value)}
          />
          <input 
            type="password" placeholder="Password" required 
            className="w-full bg-slate-900 border border-slate-700 text-white p-3 rounded-lg outline-none focus:border-blue-500"
            value={pass} onChange={e => setPass(e.target.value)}
          />
          <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-lg transition-colors">
            Register
          </button>
        </form>

        <p className="mt-6 text-center text-slate-500 text-sm">
          Got an account? <Link to="/login" className="text-emerald-500 font-semibold">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
