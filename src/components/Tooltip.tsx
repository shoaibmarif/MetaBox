import React, { useState } from 'react';

interface TooltipProps {
    content: string;
    children: React.ReactNode;
}

export function Tooltip({ content, children }: TooltipProps) {
    const [isVisible, setIsVisible] = useState(false);

    return (
        <div
            className="relative flex items-center"
            onMouseEnter={() => setIsVisible(true)}
            onMouseLeave={() => setIsVisible(false)}
        >
            {children}
            {isVisible && (
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 z-[100] animate-fade-in">
                    <div className="relative bg-primary/95 backdrop-blur-md text-white text-[11px] font-medium p-3 rounded-xl shadow-2xl border border-white/10 w-[200px] leading-relaxed text-center">
                        {content}
                        {/* Arrow */}
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-primary/95" />
                    </div>
                </div>
            )}
        </div>
    );
}
