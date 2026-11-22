import React from 'react';
import { Metadata } from 'next';
import { VideoCompressor } from './VideoCompressor';
import { Breadcrumbs } from '@/components/SEO/Breadcrumbs';
import { ToolSEOSection } from '@/components/SEO/ToolSEOSection';
import { constructToolMetadata, getToolSEO } from '@/config/seo';

export const metadata: Metadata = constructToolMetadata('video-compress');

export default function VideoCompressPage() {
    const tool = getToolSEO('video-compress')!;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-8 md:py-12 space-y-8">
            <Breadcrumbs items={[{ name: tool.categoryName, href: tool.categoryHref }, { name: tool.name, href: tool.href }]} />

            <div className="text-center space-y-2">
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-primary">
                    {tool.name}
                </h1>
                <p className="text-text-muted text-sm sm:text-base max-w-2xl mx-auto font-medium">
                    {tool.description}
                </p>
            </div>

            <VideoCompressor />

            <ToolSEOSection toolId="video-compress" />
        </div>
    );
}
