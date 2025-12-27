
import React from 'react';
import { HashRouter, Routes, Route, Link, useParams, Navigate } from 'react-router-dom';
import { ASSIGNMENTS } from './constants';
import AssignmentList from './components/AssignmentList';
import AssignmentEditor from './components/AssignmentEditor';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import { AuthProvider, useAuth } from './context/AuthContext';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-slate-900 border-b border-slate-800 px-6 py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-blue-600 p-1.5 rounded-lg shadow-lg shadow-blue-900/40 group-hover:scale-110 transition-transform">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-white">Cipher<span className="text-blue-500">SQL</span>Studio</span>
        </Link>
        
        <div className="flex items-center gap-4 lg:gap-8">
          <Link to="/" className="text-slate-400 hover:text-white transition-colors text-sm font-semibold hidden sm:block tracking-wide">Challenges</Link>
          
          {user ? (
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end hidden sm:flex">
                <span className="text-white text-xs font-bold">{user.username}</span>
                <span className="text-slate-500 text-[9px] uppercase tracking-[0.2em] font-extrabold">Active Student</span>
              </div>
              <button 
                onClick={logout}
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2 rounded-xl text-xs font-bold transition-all border border-slate-700 active:scale-95"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login" className="text-slate-400 hover:text-white text-sm font-bold px-2 transition-colors">Login</Link>
              <Link to="/signup" className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-xl text-sm font-bold transition-all shadow-lg shadow-blue-900/20 active:scale-95">
                Join Free
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <div className="min-h-screen flex flex-col selection:bg-blue-500/30">
          <Navbar />
          <main className="flex-1 flex flex-col">
            <Routes>
              <Route path="/" element={<AssignmentList />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/assignment/:id" element={
                <ProtectedRoute>
                  <AssignmentEditorWrapper />
                </ProtectedRoute>
              } />
            </Routes>
          </main>
          <footer className="bg-slate-900 border-t border-slate-800 py-10 px-6 mt-auto">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-slate-500 text-sm font-medium">
                &copy; {new Date().getFullYear()} CipherSQLStudio. Handcrafted by <span className="text-slate-300 font-bold">Ashutosh</span>.
              </div>
              <div className="flex gap-6 text-slate-600 text-xs font-bold uppercase tracking-widest">
                <a href="#" className="hover:text-blue-500 transition-colors">Privacy</a>
                <a href="#" className="hover:text-blue-500 transition-colors">Terms</a>
                <a href="#" className="hover:text-blue-500 transition-colors">Support</a>
              </div>
            </div>
          </footer>
        </div>
      </HashRouter>
    </AuthProvider>
  );
};

const AssignmentEditorWrapper: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const assignment = ASSIGNMENTS.find(a => a.id === id);

  if (!assignment) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-center px-4">
        <h2 className="text-2xl font-bold text-slate-300 tracking-tight">Assignment Missing</h2>
        <p className="text-slate-500 mt-2">Looks like this query path doesn't exist in our DB.</p>
        <Link to="/" className="mt-8 bg-slate-800 text-white px-6 py-2 rounded-xl font-bold hover:bg-slate-700 transition-all border border-slate-700">Back to Library</Link>
      </div>
    );
  }

  return <AssignmentEditor assignment={assignment} />;
};

export default App;
