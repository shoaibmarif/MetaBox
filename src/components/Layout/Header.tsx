"use client";
import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '../ThemeToggle';
import { menuItems, ChevronDown, Box } from '@/constants/navigation';
import clsx from 'clsx';

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const pathname = usePathname();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 h-16 w-full bg-background/80 backdrop-blur-md border-b border-card-border px-4 md:px-8 flex items-center justify-between">
      <div className="flex items-center gap-8">
        {/* Mobile Menu Trigger */}
        <button 
          onClick={onMenuClick}
          className="md:hidden p-2 -ml-2 text-foreground hover:bg-card-bg rounded-md"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>

        {/* Brand - visible on larger screens in header */}
        <Link href="/" className="hidden md:flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform duration-300">
               <Box />
            </div>
            <span className="text-xl font-black tracking-tighter text-foreground">
               MegaBox
            </span>
        </Link>

        {/* Desktop Horizontal Navigation */}
        <nav className="hidden lg:flex items-center gap-1" ref={dropdownRef}>
            {menuItems.map((item) => (
              <div key={item.title} className="relative">
                 <button 
                    onClick={() => setActiveDropdown(activeDropdown === item.title ? null : item.title)}
                    className={clsx(
                       "flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all duration-200",
                       activeDropdown === item.title ? "bg-primary/10 text-primary" : "text-text-muted hover:bg-white/5 hover:text-foreground"
                    )}
                 >
                    {item.title}
                    <span className={clsx("transition-transform duration-300", activeDropdown === item.title && "rotate-180")}>
                        <ChevronDown />
                    </span>
                 </button>

                 {/* Dropdown Menu */}
                 <div className={clsx(
                    "absolute top-full left-0 mt-2 w-56 bg-card border border-card-border rounded-2xl shadow-2xl p-2 transition-all duration-300 origin-top-left z-50",
                    activeDropdown === item.title ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
                 )}>
                    <div className="space-y-1">
                        {item.children?.map((sub) => (
                          <Link
                             key={sub.href}
                             href={sub.href}
                             className={clsx(
                                "block px-4 py-3 text-xs font-bold rounded-xl transition-all duration-200",
                                pathname === sub.href 
                                    ? "bg-primary text-white" 
                                    : "text-text-muted hover:bg-white/5 hover:text-foreground"
                             )}
                             onClick={() => setActiveDropdown(null)}
                          >
                             {sub.title}
                          </Link>
                        ))}
                    </div>
                 </div>
              </div>
            ))}
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <ThemeToggle />
        <div className="hidden md:flex items-center gap-2 bg-secondary/50 px-4 py-2 rounded-2xl border border-card-border group focus-within:border-primary/50 transition-all duration-300">
           <svg className="text-text-muted group-focus-within:text-primary transition-colors" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
           <input 
             type="text" 
             placeholder="Search tools..." 
             className="bg-transparent border-none outline-none text-xs font-bold w-32 focus:w-48 transition-all text-foreground placeholder:text-text-muted/50 uppercase tracking-widest"
           />
        </div>
      </div>
    </header>
  );
}
