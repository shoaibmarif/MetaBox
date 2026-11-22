"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '../ThemeToggle';
import { menuItems, MenuItem } from '@/constants/navigation';
import clsx from 'clsx';

interface HeaderProps {
  onMenuClick: () => void;
}

function NavItem({ item, pathname }: { item: MenuItem; pathname: string }) {
  const hasChildren = item.children && item.children.length > 0;
  const isActive = hasChildren
    ? item.children!.some((c) => pathname === c.href)
    : pathname === item.href;

  if (hasChildren) {
    return (
      <div className="relative group">
        <button
          type="button"
          aria-haspopup="true"
          className={clsx(
            "flex items-center gap-1.5 px-3 py-2 text-[14px] font-medium rounded-full transition-all duration-300 ease-out border border-transparent min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
            isActive
              ? "bg-primary/10 text-primary font-bold border-primary/20 shadow-sm"
              : "text-text-muted hover:text-primary hover:bg-primary/5 hover:border-primary/5"
          )}
        >
          {item.title}
          <svg
            className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-transform duration-200 group-hover:rotate-180"
            viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>

        {/* Dropdown */}
        <div className="absolute top-full left-0 pt-1.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200 z-50">
          <div className="bg-card border border-card-border rounded-xl shadow-xl shadow-black/10 py-1.5 min-w-[200px] backdrop-blur-xl">
            {item.children!.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                className={clsx(
                  "block px-4 py-2.5 text-[13px] font-medium transition-all duration-200 rounded-lg mx-1 min-h-[36px] flex items-center",
                  pathname === child.href
                    ? "text-primary bg-primary/10 font-semibold"
                    : "text-text-muted hover:text-primary hover:bg-primary/5 hover:pl-5"
                )}
              >
                {child.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <Link
      href={item.href!}
      className={clsx(
        "flex items-center px-4 py-2 text-[14px] font-medium rounded-full transition-all duration-300 ease-out border border-transparent min-h-[44px]",
        pathname === item.href
          ? "bg-primary/10 text-primary font-bold border-primary/20 shadow-sm"
          : "text-text-muted hover:text-primary hover:bg-primary/5 hover:border-primary/5 hover:-translate-y-0.5"
      )}
    >
      {item.title}
    </Link>
  );
}

export function Header({ onMenuClick }: HeaderProps) {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 z-30 h-16 w-full bg-background/95 backdrop-blur-md border-b border-card-border flex items-center justify-between">
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3 sm:gap-8">
          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open mobile navigation menu"
            className="md:hidden p-2.5 -ml-2 text-foreground hover:bg-card rounded-xl border border-transparent hover:border-card-border transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>

          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5 group min-h-[44px]">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform duration-300">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </div>
            <span className="text-xl font-black tracking-tighter text-foreground">
              MegaBox
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav aria-label="Main Navigation" className="hidden xl:flex items-center gap-1">
          {menuItems.map((item) => (
            <NavItem key={item.title} item={item} pathname={pathname} />
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
