
import React from 'react';
import { Link } from 'react-router-dom';
import { ASSIGNMENTS } from '../constants';
import { Difficulty } from '../types';
import { useAuth } from '../context/AuthContext';

const AssignmentList: React.FC = () => {
  const { user, getUserProgress } = useAuth();
  const progress = getUserProgress();
  const completed = Object.values(progress).filter(p => p.isCompleted).length;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6 border-b border-slate-800 pb-10">
        <div>
          <h1 className="text-3xl font-bold text-white">SQL Challenges</h1>
          <p className="text-slate-400 mt-2">Practice and master PostgreSQL logic.</p>
        </div>
        {user && (
          <div className="text-right">
            <span className="text-slate-500 text-sm block mb-1">YOUR PROGRESS</span>
            <span className="text-2xl font-bold text-blue-500">{completed} / {ASSIGNMENTS.length} Done</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ASSIGNMENTS.map((item) => {
          const done = progress[item.id]?.isCompleted;
          return (
            <div key={item.id} className={`bg-slate-800 border ${done ? 'border-emerald-500/30' : 'border-slate-700'} p-6 rounded-xl transition-all hover:bg-slate-700/50`}>
              <div className="flex justify-between items-center mb-4">
                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${item.difficulty === Difficulty.EASY ? 'bg-emerald-500/20 text-emerald-400' : item.difficulty === Difficulty.MEDIUM ? 'bg-amber-500/20 text-amber-400' : 'bg-rose-500/20 text-rose-400'}`}>
                  {item.difficulty}
                </span>
                {done && <span className="text-emerald-400 text-xs font-bold">✓ COMPLETED</span>}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-slate-400 text-sm mb-6 line-clamp-2">{item.description}</p>
              <Link to={`/assignment/${item.id}`} className="block text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg transition-colors text-sm">
                {done ? 'Review' : 'Start'}
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AssignmentList;
