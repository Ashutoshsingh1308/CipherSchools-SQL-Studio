
import React, { useState, useEffect } from 'react';
import { Assignment, QueryResult } from '../types';
import { executeQuery } from '../services/sqlService';
import { getSqlHint } from '../services/geminiService';
import { useAuth } from '../context/AuthContext';
import SchemaViewer from './SchemaViewer';
import SqlResults from './SqlResults';
import HintPanel from './HintPanel';

interface AssignmentEditorProps {
  assignment: Assignment;
}

const AssignmentEditor: React.FC<AssignmentEditorProps> = ({ assignment }) => {
  const { getUserProgress, updateProgress } = useAuth();
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<QueryResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isHintLoading, setIsHintLoading] = useState(false);
  const [hint, setHint] = useState<string | null>(null);

  useEffect(() => {
    // Load last saved query or default
    const progress = getUserProgress();
    const saved = progress[assignment.id];
    setQuery(saved?.lastQuery || `SELECT * FROM ${assignment.sampleTables[0].tableName};`);
    setResult(null);
    setHint(null);
  }, [assignment.id]);

  const handleRunQuery = async () => {
    setIsLoading(true);
    setResult(null);
    try {
      const res = await executeQuery(assignment, query);
      setResult(res);
      // PERSIST PROGRESS
      updateProgress(assignment.id, query, !!res.isCorrect);
    } catch (err) {
      setResult({ success: false, error: 'System error processing query.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGetHint = async () => {
    setIsHintLoading(true);
    try {
      const h = await getSqlHint(assignment, query);
      setHint(h);
    } catch (err) {
      setHint("Failed to load hint. Try again.");
    } finally {
      setIsHintLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col lg:flex-row bg-[#0b0f1a] h-full">
      {/* Left Sidebar: Question & Schema */}
      <div className="w-full lg:w-1/3 border-r border-slate-800 flex flex-col h-full">
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          <section>
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-blue-500/10 text-blue-400 text-[10px] font-extrabold uppercase tracking-widest px-2 py-1 rounded">Challenge</span>
              <h2 className="text-xl font-bold text-white">{assignment.title}</h2>
            </div>
            <p className="text-slate-300 leading-relaxed bg-slate-800/30 p-5 rounded-2xl border border-slate-700/50 shadow-inner">
              {assignment.question}
            </p>
          </section>

          <section>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
              <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
              </svg>
              Table Schemas
            </h3>
            <div className="space-y-4">
              {assignment.sampleTables.map((table) => (
                <SchemaViewer key={table.tableName} table={table} />
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Right Content: Editor & Results */}
      <div className="flex-1 flex flex-col overflow-hidden h-full">
        {/* SQL Editor Area */}
        <div className="flex-1 flex flex-col border-b border-slate-800 min-h-[300px]">
          <div className="bg-slate-900 px-6 py-3 border-b border-slate-800 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-rose-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500/50"></div>
              <span className="ml-2 text-xs font-bold text-slate-500 fira-code uppercase tracking-wider">workspace.sql</span>
            </div>
            <div className="flex gap-2">
               <button 
                onClick={handleGetHint}
                disabled={isHintLoading}
                className="flex items-center gap-1.5 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-bold rounded-xl transition-all border border-amber-400/20 disabled:opacity-50"
              >
                {isHintLoading ? (
                  <div className="w-3 h-3 border-2 border-amber-400/30 border-t-amber-400 rounded-full animate-spin"></div>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                )}
                Get Hint
              </button>
              <button 
                onClick={handleRunQuery}
                disabled={isLoading}
                className="flex items-center gap-1.5 px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition-all shadow-lg shadow-blue-900/30 disabled:opacity-50"
              >
                {isLoading ? (
                   <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                )}
                Run Query
              </button>
            </div>
          </div>
          <div className="flex-1 relative">
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-full bg-[#0d1117] text-slate-300 p-8 fira-code text-[15px] leading-relaxed resize-none focus:outline-none"
              spellCheck={false}
              placeholder="-- SELECT * FROM employees WHERE department = 'Sales'..."
            />
          </div>
        </div>

        {/* Results Panel */}
        <div className="flex-1 flex flex-col bg-[#0b0f1a] relative min-h-[300px]">
          <div className="bg-slate-900/80 px-6 py-3 border-b border-slate-800 flex justify-between items-center">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em]">Output Window</span>
            {result && result.isCorrect && (
                <div className="flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/20 text-[10px] font-extrabold uppercase tracking-widest">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Completed
                </div>
            )}
          </div>
          <div className="flex-1 overflow-auto p-6">
             {hint && <HintPanel hint={hint} onClose={() => setHint(null)} />}
             <SqlResults result={result} isLoading={isLoading} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssignmentEditor;
