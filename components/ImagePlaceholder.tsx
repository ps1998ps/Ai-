
import React from 'react';
import { Box, Sparkles, Layers, Clock } from 'lucide-react';

const ImagePlaceholder: React.FC = () => {
  return (
    <div className="flex w-full justify-start mb-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
        {/* Changed max-w constraints to w-full to maximize size */}
        <div className="flex w-full gap-4 flex-row">
            
            {/* Transparent spacer to align with AI avatar column */}
            <div className="w-8 h-8 shrink-0 opacity-0 hidden sm:block"></div>

            <div className="relative w-full">
                {/* Main Card Container - Full Width */}
                <div className="w-full bg-white rounded-2xl border border-slate-100 shadow-[0_8px_30px_-6px_rgba(0,0,0,0.05)] p-3 flex flex-col relative overflow-hidden transition-all hover:shadow-lg group">
                    
                    {/* 1x4 Grid Area (Row Layout) - Increased gap slightly for clarity */}
                    <div className="flex-1 grid grid-cols-4 gap-3 relative z-10 mb-3">
                         {[0, 1, 2, 3].map((i) => (
                             <div key={i} className="relative aspect-[3/4] bg-slate-50/80 rounded-xl border border-slate-100 overflow-hidden group/cell">
                                 {/* Grid Background pattern per cell */}
                                 <div className="absolute inset-0 opacity-[0.4]" 
                                     style={{ 
                                         backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', 
                                         backgroundSize: '8px 8px'
                                     }}>
                                 </div>
                                 
                                 {/* Scanning Pulse per cell (Staggered animation) */}
                                 <div 
                                    className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/60 to-transparent opacity-0 animate-[shimmer_2.5s_infinite]"
                                    style={{ animationDelay: `${i * 0.4}s` }}
                                 ></div>
                                 
                                 {/* Subtle Center Icon placeholder */}
                                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30 scale-90 group-hover/cell:scale-100 transition-transform duration-500">
                                     <Box size={24} className="text-brand-300" strokeWidth={1.5} />
                                 </div>
                             </div>
                         ))}

                         {/* Central Floating Processing Hub */}
                         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
                             {/* Ambient Glow */}
                             <div className="absolute inset-0 bg-brand-500/20 blur-xl rounded-full scale-150 animate-pulse"></div>
                             
                             {/* The Physical Hub */}
                             <div className="w-14 h-14 bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl border border-white/60 flex items-center justify-center relative ring-1 ring-slate-100/50">
                                  
                                  {/* Outer Rotating Dashed Ring */}
                                  <div className="absolute inset-[-4px] border border-dashed border-brand-200/60 rounded-full animate-[spin_10s_linear_infinite]"></div>
                                  
                                  {/* Inner Progress Indicator */}
                                  <svg className="w-14 h-14 absolute -rotate-90 pointer-events-none drop-shadow-sm">
                                      <circle cx="28" cy="28" r="12" stroke="currentColor" strokeWidth="2.5" fill="none" className="text-slate-100" />
                                      <circle cx="28" cy="28" r="12" stroke="currentColor" strokeWidth="2.5" fill="none" className="text-brand-500 animate-[pulse_1.5s_ease-in-out_infinite]" strokeDasharray="75" strokeDashoffset="20" strokeLinecap="round" />
                                  </svg>

                                  {/* Center Icon */}
                                  <div className="relative z-10 bg-gradient-to-br from-brand-500 to-indigo-600 rounded-lg p-1.5 shadow-sm">
                                    <Sparkles size={14} className="text-white animate-spin-slow" fill="currentColor" />
                                  </div>
                             </div>
                         </div>
                    </div>

                    {/* Bottom Status Bar */}
                    <div className="h-10 mt-auto flex items-center justify-between px-3 bg-slate-50 rounded-xl border border-slate-100">
                        <div className="flex items-center gap-3">
                             {/* Animated Wave Bars */}
                             <div className="flex gap-0.5 items-end h-3">
                                <span className="w-0.5 h-1.5 bg-brand-400 rounded-full animate-[wave_1s_infinite]"></span>
                                <span className="w-0.5 h-2.5 bg-brand-500 rounded-full animate-[wave_1s_infinite_0.2s]"></span>
                                <span className="w-0.5 h-1.5 bg-brand-400 rounded-full animate-[wave_1s_infinite_0.4s]"></span>
                             </div>
                             
                             <div className="flex flex-col justify-center">
                                <span className="text-[11px] font-bold text-slate-700 uppercase tracking-tight leading-none mb-0.5">Batch Generation</span>
                                <span className="text-[10px] text-slate-400 font-medium leading-none flex items-center gap-1.5">
                                    <Layers size={10} />
                                    Creating 4 Variations
                                </span>
                             </div>
                        </div>
                        
                        <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 bg-white rounded-lg border border-slate-100 shadow-sm">
                            <Clock size={12} className="text-brand-400" />
                            <div className="text-[11px] font-mono font-medium text-slate-600 tabular-nums">
                                00:04
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default ImagePlaceholder;
