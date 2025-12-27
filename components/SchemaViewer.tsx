
import React, { useState } from 'react';
import { TableSchema } from '../types';

const SchemaViewer: React.FC<{ table: TableSchema }> = ({ table }) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl overflow-hidden transition-all">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-3 bg-slate-800 hover:bg-slate-700 transition-colors"
      >
        <div className="flex items-center gap-2">
          <svg className={`w-4 h-4 transition-transform text-slate-400 ${isOpen ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-sm font-bold text-blue-400 fira-code">{table.tableName}</span>
        </div>
        <span className="text-[10px] bg-slate-700 text-slate-400 px-1.5 py-0.5 rounded uppercase font-bold tracking-tighter">Table</span>
      </button>

      {isOpen && (
        <div className="p-3 border-t border-slate-700/50">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-slate-500 border-b border-slate-700/50">
                <th className="pb-2 font-medium">Column</th>
                <th className="pb-2 font-medium">Type</th>
              </tr>
            </thead>
            <tbody className="fira-code">
              {table.columns.map((col, idx) => (
                <tr key={idx} className="group hover:bg-white/5 transition-colors">
                  <td className="py-2 text-slate-300 font-medium">{col.columnName}</td>
                  <td className="py-2 text-slate-500 italic">{col.dataType}</td>
                </tr>
              ))}
            </tbody>
          </table>
          
          <div className="mt-4 pt-4 border-t border-slate-700/50">
            <div className="text-[10px] text-slate-500 font-bold uppercase mb-2 tracking-widest">Sample Rows ({table.rows.length})</div>
            <div className="overflow-x-auto">
              <table className="w-full text-[11px] text-left">
                <tbody>
                  {table.rows.slice(0, 3).map((row, idx) => (
                    <tr key={idx} className="border-b border-slate-700/20 last:border-0">
                      {table.columns.map((col, cIdx) => (
                        <td key={cIdx} className="py-1 px-1 text-slate-400 truncate max-w-[80px]">
                          {row[col.columnName]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SchemaViewer;
