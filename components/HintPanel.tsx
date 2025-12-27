
import React from 'react';

interface HintPanelProps {
  hint: string;
  onClose: () => void;
}

const HintPanel: React.FC<HintPanelProps> = ({ hint, onClose }) => {
  return (
    <div className="absolute top-4 left-4 right-4 z-40 animate-in slide-in-from-top-4 duration-300">
      <div className="bg-slate-800 border-2 border-amber-500/30 rounded-2xl shadow-2xl p-6 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
        
        <div className="flex justify-between items-start mb-4 relative z-10">
          <div className="flex items-center gap-3">
             <div className="bg-amber-500/20 p-2 rounded-lg">
                <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
             </div>
             <div>
                <h4 className="text-white font-bold text-sm">AI Tutor Hint</h4>
                <p className="text-amber-500/60 text-[10px] uppercase font-bold tracking-widest">Intelligent Guidance</p>
             </div>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-500 hover:text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="text-slate-300 text-sm leading-relaxed relative z-10">
          {hint.split('\n').map((line, i) => (
            <p key={i} className="mb-2 last:mb-0">{line}</p>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-slate-700/50 flex justify-end relative z-10">
           <button 
            onClick={onClose}
            className="text-xs font-bold text-slate-400 hover:text-white uppercase tracking-widest"
           >
             Got it, thanks!
           </button>
        </div>
      </div>
    </div>
  );
};

export default HintPanel;
