import React from 'react';
import { Loader2 } from 'lucide-react';

const Loader = ({ fullScreen = false, text = 'Loading...' }) => {
  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex flex-col items-center justify-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-brand-500/20 border border-brand-500/40 flex items-center justify-center text-brand-400 animate-pulse">
          <Loader2 className="w-7 h-7 animate-spin" />
        </div>
        <p className="text-sm font-semibold text-slate-300 tracking-wide">{text}</p>
      </div>
    );
  }

  return (
    <div className="py-12 flex flex-col items-center justify-center gap-3">
      <Loader2 className="w-8 h-8 text-brand-400 animate-spin" />
      <p className="text-xs font-medium text-slate-400">{text}</p>
    </div>
  );
};

export default Loader;
