"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import { menuItems, ChevronDown, Box } from '@/constants/navigation';

export function Sidebar({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState<string | null>('Image Tools');

  const toggleExpand = (title: string) => {
    setExpanded(prev => prev === title ? null : title);
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
          onClick={onClose}
        />
      )}
      
      <aside className={clsx(
        "fixed top-0 left-0 h-screen w-72 z-50 bg-card border-r border-card-border transition-transform duration-300 ease-in-out md:hidden",
        !isOpen && "-translate-x-full"
      )}>
        <div className="h-full flex flex-col overflow-hidden">
            <div className="p-8 pb-6 flex items-center justify-between">
              <Link href="/" className="group flex items-center gap-3">
                 <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform duration-300">
                    <Box />
                 </div>
                 <span className="text-2xl font-black tracking-tighter text-foreground">
                    MegaBox
                 </span>
              </Link>
              <button onClick={onClose} className="md:hidden text-text-muted hover:text-foreground">
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 py-2 space-y-1 custom-scrollbar">
                {menuItems.map((item) => (
                  <div key={item.title} className="space-y-1">
                     <button 
                        onClick={() => toggleExpand(item.title)}
                        className={clsx(
                           "flex items-center justify-between w-full p-3.5 text-sm font-bold rounded-xl transition-all duration-200 group relative",
                           expanded === item.title ? "bg-primary/10 text-primary" : "text-text-muted hover:bg-white/5 hover:text-foreground"
                        )}
                     >
                        <span className="flex items-center gap-3 relative z-10">
                           <span className={clsx("transition-transform duration-300", expanded === item.title && "scale-110")}>{item.icon}</span>
                           {item.title}
                        </span>
                        <span className={clsx("transition-transform duration-300 relative z-10", expanded === item.title && "rotate-180 text-primary")}>
                            <ChevronDown />
                        </span>
                     </button>
                     
                     {/* Submenu */}
                     <div className={clsx(
                        "overflow-hidden transition-all duration-500 ease-in-out",
                        expanded === item.title ? "max-h-[500px] opacity-100 mt-1 mb-2" : "max-h-0 opacity-0"
                     )}>
                        <div className="pl-12 space-y-1">
                          {item.children?.map((sub: { title: string; href: string }) => (
                             <Link
                                key={sub.href}
                                href={sub.href}
                                className={clsx(
                                   "block py-2.5 text-xs font-medium transition-all duration-200 relative group/item",
                                   pathname === sub.href 
                                       ? "text-primary translate-x-1" 
                                       : "text-text-muted/60 hover:text-foreground hover:translate-x-1"
                                )}
                                onClick={() => { if(window.innerWidth < 768) onClose(); }}
                             >
                                {pathname === sub.href && (
                                   <span className="absolute left-[-12px] top-1/2 -translate-y-1/2 w-1 h-4 bg-primary rounded-full" />
                                )}
                                {sub.title}
                             </Link>
                          ))}
                        </div>
                     </div>
                  </div>
                ))}
            </nav>
            
            <div className="p-8 mt-auto border-t border-card-border/50 bg-white/[0.02]">
                <div className="flex items-center gap-2 mb-1">
                   <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
                   <span className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">Operational</span>
                </div>
                <p className="text-[10px] text-text-muted opacity-50 font-bold">Build v1.1.0-Modern</p>
            </div>
        </div>
      </aside>
    </>
  );
}
