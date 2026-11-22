import React from 'react';
import { Metadata } from 'next';
import { AudioCleanup } from '@/components/AudioCleanup';
import { Breadcrumbs } from '@/components/SEO/Breadcrumbs';
import { ToolSEOSection } from '@/components/SEO/ToolSEOSection';
import { constructToolMetadata, getToolSEO } from '@/config/seo';

export const metadata: Metadata = constructToolMetadata('audio-vocal-remover');

export default function AudioVocalRemoverPage() {
    const tool = getToolSEO('audio-vocal-remover')!;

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

            <AudioCleanup
                type="vocal"
                title="Center Channel Cancellation"
                description="Removes audio that is identical in both left and right channels (usually vocals)."
                icon="🎤"
            />

            <ToolSEOSection toolId="audio-vocal-remover" />
        </div>
    );
}
