import React from 'react';
import Link from 'next/link';
import { getToolsByCategory, ToolMetadata } from '@/config/tools';

interface ToolGridProps {
    category: ToolMetadata['category'];
}

export function ToolGrid({ category }: ToolGridProps) {
    const tools = getToolsByCategory(category);

    if (tools.length === 0) {
        return (
            <div className="text-center py-20">
                <p className="text-text-muted text-lg">More tools coming soon!</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tools.map((tool) => (
                <Link
                    key={tool.id}
                    href={tool.href}
                    className="group relative bg-card border border-card-border p-8 rounded-3xl hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 shadow-lg overflow-hidden flex flex-col justify-between h-full"
                >
                    <div className="relative z-10">
                        <div className="mb-6 w-12 h-12 text-primary bg-primary/10 p-2.5 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                            {tool.icon}
                        </div>
                        <h3 className="text-xl font-black text-foreground mb-3">{tool.name}</h3>
                        <p className="text-text-muted font-medium">{tool.description}</p>
                    </div>
                </Link>
            ))}
        </div>
    );
}
