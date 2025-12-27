
import React from 'react';
import { QueryResult } from '../types';

interface SqlResultsProps {
  result: QueryResult | null;
  isLoading: boolean;
}

const SqlResults: React.FC<SqlResultsProps> = ({ result, isLoading }) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-500">
        <div className="w-8 h-8 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin mb-4"></div>
        <p className="text-sm font-medium animate-pulse">Executing SQL in sandbox...</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-600 opacity-60">
        <svg className="w-12 h-12 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        <p className="text-sm">Write a query and hit "Run" to see data.</p>
      </div>
    );
  }

  if (!result.success) {
    return (
      <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400">
        <div className="flex items-center gap-2 mb-2 font-bold text-sm">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          Error
        </div>
        <p className="text-xs fira-code leading-relaxed">{result.error}</p>
      </div>
    );
  }

  if (!result.data || result.data.length === 0) {
    return (
       <div className="flex flex-col items-center justify-center h-full text-slate-500">
        <p className="text-sm italic">Query executed successfully, but returned 0 rows.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-800">
      <table className="w-full text-left text-sm whitespace-nowrap">
        <thead className="bg-slate-800 text-slate-400 uppercase text-[10px] tracking-widest font-bold">
          <tr>
            <th className="px-4 py-2 border-r border-slate-700/50 w-10 text-center">#</th>
            {result.columns?.map((col, idx) => (
              <th key={idx} className="px-4 py-2 border-r border-slate-700/50 last:border-0">{col}</th>
            ))}
          </tr>
        </thead>
        <tbody className="fira-code bg-slate-900/30">
          {result.data.map((row, rowIdx) => (
            <tr key={rowIdx} className="border-b border-slate-800/50 hover:bg-blue-500/5 transition-colors">
              <td className="px-4 py-3 text-slate-500 text-center border-r border-slate-800/50">{rowIdx + 1}</td>
              {result.columns?.map((col, colIdx) => (
                <td key={colIdx} className="px-4 py-3 text-slate-300 border-r border-slate-800/50 last:border-0">
                  {typeof row[col] === 'number' ? (
                    <span className="text-amber-400">{row[col]}</span>
                  ) : row[col]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SqlResults;
