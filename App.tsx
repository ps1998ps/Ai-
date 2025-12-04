
import React, { useState, useEffect, useRef } from 'react';
import Sidebar from './components/Sidebar';
import ChatMessage from './components/ChatMessage';
import LoadingIndicator from './components/LoadingIndicator';
import ImagePlaceholder from './components/ImagePlaceholder';
import { Message } from './types';
import { 
    Menu, 
    Bell, 
    Crown, 
    Gift, 
    Headphones,
    Upload,
    Wand2,
    Send,
    BookOpen
} from './components/icons';

const App: React.FC = () => {
    // Initial messages mimicking the screenshot
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            sender: 'user',
            type: 'text',
            content: '图1为蜜晨咖的LOGO，图2为参考包装样式，一款简单高端的糕点手提袋和小盒子，LOGO在包装上小一些，包装上面的文字为“蜜晨咖·伴手礼”，一个高端伴手礼的纸质手提袋，袋子的颜色为暖色系渐变色，偏香槟色，长方形的包装盒3个，C4D建模，高端大气简约场景。',
            timestamp: Date.now() - 100000
        },
        {
            id: '2',
            sender: 'ai',
            type: 'text',
            content: '您好！我已了解您的需求，将为“蜜晨咖·伴手礼”设计一款高端简约的暖色渐变手提袋与三款C4D建模礼盒，LOGO精致呈现，整体风格优雅大气。',
            timestamp: Date.now() - 80000
        },
        {
            id: '3',
            sender: 'ai',
            type: 'text',
            content: '感谢您的详细说明！我即将在使用图像编辑工具，将您提供的LOGO与参考包装样式进行创意融合，生成一款香槟色暖系渐变、简约大气的手提袋及三款C4D建模礼盒，确保LOGO小巧精致、“蜜晨咖·伴手礼”字样优雅呈现。请稍等片刻，我马上为您制作。',
            timestamp: Date.now() - 60000
        }
    ]);

    const [isLoading, setIsLoading] = useState(true);
    const [loadingStatus, setLoadingStatus] = useState<'thinking' | 'generating' | 'finalizing'>('thinking');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Simulate the loading phases -> Result
    useEffect(() => {
        if (!isLoading) return;

        // Sequence: Thinking -> Generating (Show Placeholder) -> Finalizing -> Show Result
        const timer1 = setTimeout(() => setLoadingStatus('generating'), 1500);
        const timer2 = setTimeout(() => setLoadingStatus('finalizing'), 5500);
        
        const timer3 = setTimeout(() => {
            // Add the final result message
            const newMsg: Message = {
                id: '4',
                sender: 'ai',
                type: 'image-result',
                content: '',
                timestamp: Date.now(),
                images: [
                    'https://images.unsplash.com/photo-1631679706909-1844bbd0d22d?auto=format&fit=crop&q=80&w=400&h=533', // Packaging bag/box feel
                    'https://images.unsplash.com/photo-1595231776515-ddffb1f4eb73?auto=format&fit=crop&q=80&w=400&h=533', // Warm tone gift
                    'https://images.unsplash.com/photo-1606166187734-a451e04b4374?auto=format&fit=crop&q=80&w=400&h=533', // Elegant box
                    'https://images.unsplash.com/photo-1627483262769-04d0a1401487?auto=format&fit=crop&q=80&w=400&h=533'  // 3D rendering feel
                ]
            };
            setMessages(prev => [...prev, newMsg]);
            setIsLoading(false);
        }, 7500);

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
            clearTimeout(timer3);
        };
    }, []);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading, loadingStatus]);

    // Determine if we should show the image placeholder
    // We show it during 'generating' and 'finalizing' phases
    const showImagePlaceholder = isLoading && (loadingStatus === 'generating' || loadingStatus === 'finalizing');

    return (
        <div className="flex h-screen w-full bg-slate-50 font-sans">
            
            {/* Left Sidebar */}
            <Sidebar className="hidden md:flex" />

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col h-full overflow-hidden relative">
                
                {/* Header */}
                <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-6 shrink-0 shadow-[0_1px_2px_rgba(0,0,0,0.02)] z-10">
                    <div className="flex items-center gap-8">
                        {/* Logo Area */}
                        <div className="flex items-center gap-2">
                             <div className="text-2xl font-bold tracking-tight text-slate-900">
                                X<span className="text-brand-500">·</span>FUN
                             </div>
                             <span className="text-[10px] text-slate-400 mt-1.5 ml-1 tracking-wider uppercase font-medium">Design AI</span>
                        </div>

                        {/* Top Nav */}
                        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
                            <a href="#" className="hover:text-brand-600 transition-colors">首页</a>
                            <a href="#" className="bg-black text-white px-4 py-1.5 rounded-full shadow-lg shadow-black/10">概念创意 Inspiration</a>
                            <a href="#" className="hover:text-brand-600 transition-colors">素材图片</a>
                            <a href="#" className="hover:text-brand-600 transition-colors">制作图纸</a>
                            <a href="#" className="text-brand-600">AI实验室</a>
                        </nav>
                    </div>

                    {/* Right Tools */}
                    <div className="flex items-center gap-4">
                        <button className="text-brand-600 text-sm font-semibold flex items-center gap-1 hover:bg-brand-50 px-3 py-1.5 rounded-lg transition-colors">
                            AI工具
                        </button>
                         <button className="text-slate-600 text-sm font-medium flex items-center gap-1 hover:bg-slate-50 px-3 py-1.5 rounded-lg transition-colors">
                            <BookOpen size={16} /> 教程专区
                        </button>
                        <div className="h-6 w-[1px] bg-slate-200"></div>
                        <button className="flex items-center gap-1 bg-[#FDF4E7] text-[#B48448] text-xs font-bold px-3 py-1.5 rounded-full">
                            <Crown size={14} fill="#B48448" /> 会员中心
                        </button>
                         <button className="flex items-center gap-1 bg-red-50 text-red-500 text-xs font-bold px-3 py-1.5 rounded-full">
                            <Gift size={14} /> 邀请有礼
                        </button>
                        <button className="p-2 hover:bg-slate-100 rounded-full text-slate-600">
                            <Headphones size={20} />
                        </button>
                         <button className="p-2 hover:bg-slate-100 rounded-full text-slate-600 md:hidden">
                            <Menu size={20} />
                        </button>
                    </div>
                </header>

                {/* Chat Area */}
                <main className="flex-1 overflow-y-auto px-4 md:px-[10%] lg:px-[15%] pt-8 pb-32">
                    <div className="max-w-4xl mx-auto">
                        {messages.map((msg) => (
                            <ChatMessage key={msg.id} message={msg} />
                        ))}
                        
                        {/* 1. Image Placeholder: Shows THE content being generated */}
                        {showImagePlaceholder && (
                            <ImagePlaceholder />
                        )}

                        {/* 2. Conversation Loading Indicator: Shows THE AGENT is still active/thinking */}
                        {isLoading && (
                            <div className="mb-8">
                                <LoadingIndicator status={loadingStatus} />
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                </main>

                {/* Footer Input Area */}
                <div className="absolute bottom-6 left-0 right-0 px-4 md:px-[10%] lg:px-[15%] pointer-events-none">
                     <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-[0_8px_40px_-12px_rgba(0,0,0,0.1)] border border-slate-100 p-4 pointer-events-auto relative">
                        {/* Input Mockup */}
                        <div className="flex flex-col gap-3">
                             <input 
                                type="text" 
                                placeholder="描述你的创意..." 
                                className="w-full outline-none text-slate-700 placeholder:text-slate-400 bg-transparent text-base"
                             />
                             <div className="h-16"></div> {/* Spacer for text area height */}
                             
                             <div className="flex items-center justify-between border-t border-slate-50 pt-3">
                                <div className="flex items-center gap-3">
                                     <button className="flex items-center gap-2 text-slate-600 text-xs font-semibold bg-slate-50 hover:bg-slate-100 px-3 py-2 rounded-lg transition-colors border border-slate-200">
                                        <Upload size={14} /> 上传图片
                                     </button>
                                     <button className="flex items-center gap-2 text-slate-600 text-xs font-semibold bg-slate-50 hover:bg-slate-100 px-3 py-2 rounded-lg transition-colors border border-slate-200">
                                        <Wand2 size={14} /> 选择样式
                                     </button>
                                </div>
                                <button className="bg-brand-600 hover:bg-brand-700 text-white w-10 h-10 rounded-xl flex items-center justify-center shadow-lg shadow-brand-200 transition-all hover:scale-105 active:scale-95">
                                    <Send size={18} />
                                </button>
                             </div>
                        </div>
                        
                        {/* Floating Action Button */}
                         <div className="absolute -right-20 bottom-0 bg-white p-3 rounded-2xl shadow-xl border border-slate-100 flex flex-col gap-3 items-center hidden xl:flex">
                             <button className="p-2 hover:bg-slate-50 rounded-xl text-slate-600">
                                 <Headphones size={24} />
                             </button>
                             <div className="w-8 h-[1px] bg-slate-100"></div>
                             <button className="p-2 hover:bg-slate-50 rounded-xl text-slate-600">
                                 <div className="w-5 h-5 rounded-full border border-slate-800 flex items-center justify-center text-[10px] font-bold">?</div>
                             </button>
                         </div>
                     </div>
                </div>
            </div>
        </div>
    );
};

export default App;