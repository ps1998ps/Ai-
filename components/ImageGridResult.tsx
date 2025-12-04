import React from 'react';
import { 
    Download, 
    Maximize2, 
    MoreHorizontal, 
    CheckCircle2, 
    Sparkles, 
    RefreshCw, 
    Share2 
} from 'lucide-react';

interface ImageGridResultProps {
  images: string[];
}

const ImageGridResult: React.FC<ImageGridResultProps> = ({ images }) => {
  return (
    <div className="flex w-full justify-start mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex w-full gap-4 flex-row">
            
            {/* Spacer for alignment */}
            <div className="w-8 h-8 shrink-0 hidden sm:block"></div>

            <div className="relative w-full">
                {/* Main Card Container */}
                <div className="w-full bg-white rounded-2xl border border-slate-100 shadow-[0_8px_30px_-6px_rgba(0,0,0,0.05)] p-3 flex flex-col group transition-all hover:shadow-lg">
                    
                    {/* 1x4 Image Grid */}
                    <div className="flex-1 grid grid-cols-4 gap-1.5 sm:gap-3 mb-3">
                         {images.map((imgUrl, i) => (
                             <div key={i} className="relative aspect-[3/4] bg-slate-100 rounded-xl overflow-hidden group/cell cursor-pointer ring-1 ring-slate-100">
                                 {/* Image */}
                                 <img 
                                    src={imgUrl} 
                                    alt={`Generated variant ${i + 1}`} 
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover/cell:scale-110"
                                 />
                                 
                                 {/* Hover Overlay (Glassmorphism) */}
                                 <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover/cell:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-2 backdrop-blur-[2px]">
                                     
                                     {/* Top Actions */}
                                     <div className="flex justify-between items-start">
                                         <button className="w-7 h-7 rounded-lg bg-white/20 hover:bg-white/40 backdrop-blur-md flex items-center justify-center text-white transition-colors border border-white/20">
                                            <CheckCircle2 size={14} />
                                         </button>
                                         <button className="w-7 h-7 rounded-lg bg-white/20 hover:bg-white/40 backdrop-blur-md flex items-center justify-center text-white transition-colors border border-white/20">
                                            <MoreHorizontal size={14} />
                                         </button>
                                     </div>

                                     {/* Center Action */}
                                     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-90 opacity-0 group-hover/cell:opacity-100 group-hover/cell:scale-100 transition-all duration-300 delay-75">
                                         <button className="w-10 h-10 rounded-full bg-white/30 hover:bg-white/50 backdrop-blur-md flex items-center justify-center text-white border border-white/30 shadow-lg">
                                            <Maximize2 size={18} />
                                         </button>
                                     </div>

                                     {/* Bottom Actions */}
                                     <div className="flex justify-end">
                                        <button className="w-7 h-7 rounded-lg bg-white/20 hover:bg-white/40 backdrop-blur-md flex items-center justify-center text-white transition-colors border border-white/20">
                                            <Download size={14} />
                                        </button>
                                     </div>
                                 </div>
                             </div>
                         ))}
                    </div>

                    {/* Footer Actions & Status */}
                    <div className="h-11 mt-auto flex items-center justify-between px-1 sm:px-3 bg-slate-50/50 rounded-xl border border-slate-100">
                        
                        {/* Status Left */}
                        <div className="flex items-center gap-2">
                             <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center border border-emerald-200">
                                <CheckCircle2 size={10} className="text-emerald-600" strokeWidth={3} />
                             </div>
                             <div className="flex flex-col">
                                <span className="text-[11px] font-bold text-slate-700 leading-none">Generation Complete</span>
                                <span className="text-[10px] text-slate-400 font-medium leading-none mt-0.5">4 Variations created in 4.2s</span>
                             </div>
                        </div>
                        
                        {/* Action Buttons Right */}
                        <div className="flex items-center gap-2">
                             <button className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-800 hover:bg-white border border-transparent hover:border-slate-200 transition-all text-xs font-semibold">
                                <Share2 size={12} />
                                <span className="hidden sm:inline">Share</span>
                             </button>
                             <div className="w-[1px] h-4 bg-slate-200 hidden sm:block"></div>
                             <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-slate-600 hover:text-brand-600 hover:bg-brand-50 border border-transparent hover:border-brand-200 transition-all text-xs font-semibold">
                                <RefreshCw size={12} />
                                <span>Regenerate</span>
                             </button>
                             <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white shadow-sm shadow-brand-200 transition-all text-xs font-semibold">
                                <Sparkles size={12} fill="currentColor" />
                                <span>Variations</span>
                             </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default ImageGridResult;