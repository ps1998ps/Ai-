import React from 'react';
import { Message } from '../types';
import { Sparkles, User, Image as ImageIcon } from 'lucide-react';
import ImageGridResult from './ImageGridResult';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.sender === 'user';

  // If it's an image result message, render the grid component directly
  if (message.type === 'image-result' && message.images) {
      return <ImageGridResult images={message.images} />;
  }

  return (
    <div className={`flex w-full mb-6 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex max-w-[80%] md:max-w-[70%] gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        
        {/* Avatar */}
        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm
            ${isUser ? 'bg-slate-800 text-white' : 'bg-gradient-to-br from-brand-500 to-indigo-600 text-white'}`}>
            {isUser ? <User size={16} /> : <Sparkles size={16} />}
        </div>

        {/* Message Bubble */}
        <div className={`relative px-5 py-4 rounded-2xl shadow-sm text-[15px] leading-relaxed
            ${isUser 
                ? 'bg-brand-50 rounded-tr-none text-slate-800 border border-brand-100' 
                : 'bg-white rounded-tl-none text-slate-700 border border-slate-100'
            }`}>
            
            {message.type === 'tool-usage' && (
                <div className="flex items-center gap-2 mb-3 text-brand-600 bg-brand-50 w-fit px-3 py-1 rounded-full text-xs font-semibold border border-brand-100">
                    <ImageIcon size={12} />
                    <span>图像生成</span>
                </div>
            )}
            
            <div className="whitespace-pre-wrap">
                {message.content}
            </div>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;