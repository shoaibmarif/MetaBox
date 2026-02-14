"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import { menuItems, MenuItem } from '@/constants/navigation';

function SidebarItem({ item, pathname, onClose }: { item: MenuItem; pathname: string; onClose: () => void }) {
   const [expanded, setExpanded] = useState(false);
   const hasChildren = item.children && item.children.length > 0;
   const isActive = hasChildren
      ? item.children!.some((c) => pathname === c.href)
      : pathname === item.href;

   if (hasChildren) {
      return (
         <div>
            <button
               onClick={() => setExpanded(!expanded)}
               className={clsx(
                  "flex items-center justify-between w-full p-3.5 text-sm font-medium rounded-xl transition-all duration-200",
                  isActive
                     ? "bg-primary/10 text-primary"
                     : "text-text-muted hover:bg-white/5 hover:text-foreground"
               )}
            >
               {item.title}
               <svg
                  className={clsx("w-4 h-4 transition-transform duration-200", expanded && "rotate-180")}
                  viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
               >
                  <polyline points="6 9 12 15 18 9" />
               </svg>
            </button>

            {expanded && (
               <div className="ml-4 mt-1 space-y-0.5 border-l-2 border-card-border pl-3">
                  {item.children!.map((child) => (
                     <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => { if (window.innerWidth < 768) onClose(); }}
                        className={clsx(
                           "block p-2.5 text-sm font-medium rounded-lg transition-colors duration-150",
                           pathname === child.href
                              ? "text-primary bg-primary/5"
                              : "text-text-muted hover:text-foreground hover:bg-white/5"
                        )}
                     >
                        {child.title}
                     </Link>
                  ))}
               </div>
            )}
         </div>
      );
   }

   return (
      <Link
         href={item.href!}
         className={clsx(
            "flex items-center gap-3 w-full p-3.5 text-sm font-medium rounded-xl transition-all duration-200 group relative",
            pathname === item.href
               ? "bg-primary/10 text-primary"
               : "text-text-muted hover:bg-white/5 hover:text-foreground"
         )}
         onClick={() => { if (window.innerWidth < 768) onClose(); }}
      >
         {item.title}
      </Link>
   );
}

export function Sidebar({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
   const pathname = usePathname();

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
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></svg>
                     </div>
                     <span className="text-2xl font-black tracking-tighter text-foreground">
                        MegaBox
                     </span>
                  </Link>
                  <button onClick={onClose} className="md:hidden text-text-muted hover:text-foreground">
                     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12" /></svg>
                  </button>
               </div>

               <nav className="flex-1 overflow-y-auto px-4 py-2 space-y-1 custom-scrollbar">
                  {menuItems.map((item) => (
                     <SidebarItem key={item.title} item={item} pathname={pathname} onClose={onClose} />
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
