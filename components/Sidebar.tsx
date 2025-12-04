import React from 'react';
import { 
    LayoutGrid, 
    ImageIcon, 
    Box, 
    Coffee, 
    Tent, 
    MoreHorizontal,
    Plus
} from './icons';

interface SidebarProps {
    className?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ className }) => {
    const navItems = [
        { icon: LayoutGrid, active: false },
        { icon: ImageIcon, active: true, color: 'text-brand-600 bg-brand-50 border-brand-200' }, // Active tab
        { icon: Box, active: false },
        { icon: Coffee, active: false },
        { icon: Tent, active: false },
        { icon: MoreHorizontal, active: false },
    ];

    return (
        <aside className={`w-[72px] bg-white border-r border-slate-200 flex flex-col items-center py-6 gap-6 h-full shrink-0 ${className}`}>
            {/* New Chat Button */}
            <button className="w-10 h-10 bg-brand-50 text-brand-600 hover:bg-brand-100 rounded-xl flex items-center justify-center transition-all shadow-sm border border-brand-100">
                <Plus size={20} />
            </button>

            {/* Separator */}
            <div className="w-8 h-[1px] bg-slate-100"></div>

            {/* Nav Items */}
            <div className="flex flex-col gap-4 w-full items-center">
                {navItems.map((item, idx) => (
                    <button 
                        key={idx}
                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 group relative
                            ${item.active 
                                ? 'bg-gradient-to-br from-brand-500 to-indigo-600 text-white shadow-md shadow-brand-200' 
                                : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                            }`}
                    >
                        {item.active && (
                             <div className="absolute inset-0 rounded-xl bg-white opacity-20 animate-pulse"></div>
                        )}
                        <item.icon size={20} strokeWidth={item.active ? 2 : 1.5} />
                    </button>
                ))}
            </div>

            <div className="mt-auto mb-4">
                <img src="https://picsum.photos/40/40" alt="User" className="w-9 h-9 rounded-full border-2 border-white shadow-sm ring-1 ring-slate-100" />
            </div>
        </aside>
    );
};

export default Sidebar;