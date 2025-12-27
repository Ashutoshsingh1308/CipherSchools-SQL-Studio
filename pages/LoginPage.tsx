
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await login(email, password);
    if (success) {
      navigate('/');
    } else {
      setError('Incorrect email or password.');
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center bg-[#0f172a] p-4">
      <div className="w-full max-w-sm bg-slate-800 border border-slate-700 p-8 rounded-2xl shadow-xl">
        <h2 className="text-2xl font-bold text-white mb-2 text-center">Welcome Back</h2>
        <p className="text-slate-400 text-sm mb-6 text-center">Log in to CipherSQLStudio</p>

        {error && (
          <div className="mb-4 text-rose-400 text-xs text-center bg-rose-400/10 p-3 rounded-lg border border-rose-400/20">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Email</label>
            <input 
              type="email" placeholder="ashutosh@gmail.com" required 
              className="w-full bg-slate-900 border border-slate-700 text-white p-3 rounded-lg outline-none focus:border-blue-500 transition-colors"
              value={email} onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Password</label>
            <input 
              type="password" placeholder="••••••••" required 
              className="w-full bg-slate-900 border border-slate-700 text-white p-3 rounded-lg outline-none focus:border-blue-500 transition-colors"
              value={password} onChange={e => setPassword(e.target.value)}
            />
          </div>
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-all shadow-lg shadow-blue-900/20 active:scale-[0.98]">
            Login
          </button>
        </form>

        <p className="mt-6 text-center text-slate-500 text-sm">
          New user? <Link to="/signup" className="text-blue-500 font-bold hover:underline">Register Now</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
