import React from 'react';
import { Sparkles } from 'lucide-react';

interface LoadingIndicatorProps {
  status: 'thinking' | 'generating' | 'finalizing';
}

const LoadingIndicator: React.FC<LoadingIndicatorProps> = ({ status }) => {
  return (
    <div className="flex items-start gap-3 max-w-2xl animate-in fade-in slide-in-from-bottom-2 duration-300">
      
      {/* AI Avatar - Consistent with chat */}
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-indigo-600 flex items-center justify-center shadow-sm shrink-0 ring-2 ring-white z-10">
          <Sparkles className="w-4 h-4 text-white animate-pulse" />
      </div>

      {/* Generic Conversation Loading Bubble */}
      <div className="flex items-center gap-4 px-5 py-3.5 bg-white border border-brand-100 rounded-2xl rounded-tl-none shadow-[0_2px_10px_-2px_rgba(0,0,0,0.05)]">
        
        {/* Animated AI Nodes */}
        <div className="flex items-center gap-1.5 h-4">
            <div className="w-2 h-2 bg-gradient-to-tr from-brand-400 to-brand-600 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="w-2 h-2 bg-gradient-to-tr from-brand-400 to-brand-600 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-2 h-2 bg-gradient-to-tr from-brand-400 to-brand-600 rounded-full animate-bounce"></div>
        </div>

        {/* Separator */}
        <div className="w-[1px] h-4 bg-slate-100"></div>

        {/* Status Text */}
        <span className="text-sm font-medium text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-indigo-500 animate-pulse">
            {status === 'thinking' && "正在解析需求..."}
            {status === 'generating' && "正在组织回答..."}
            {status === 'finalizing' && "正在输入..."}
        </span>

      </div>
    </div>
  );
};

export default LoadingIndicator;