import React from 'react';
import { ToolGrid } from '@/components/ToolGrid';

export default function ImageToolsPage() {
    return (
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-24">
            <div className="text-center space-y-6 mb-16">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-primary uppercase">
                    Image Tools
                </h1>
                <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto">
                    Professional grade image processing tools. Compress, convert, edit, and more.
                    100% client-side privacy.
                </p>
            </div>

            <ToolGrid category="image" />
        </div>
    );
}
