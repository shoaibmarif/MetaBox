"use client";
import React, { useState } from 'react';
import clsx from 'clsx';
import { ImageResizer } from '../resize/ImageResizer';
import { ImageCropper } from '../crop/ImageCropper';
import { ImageTransformer } from '../transform/ImageTransformer';
import { ImageFilters } from '../filters/ImageFilters';
import { AspectRatioChanger } from '../aspect-ratio/AspectRatioChanger';

const tabs = [
    { id: 'resize', label: 'Resize', icon: '↔' },
    { id: 'crop', label: 'Crop', icon: '⬜' },
    { id: 'transform', label: 'Rotate & Flip', icon: '🔄' },
    { id: 'filters', label: 'Filters', icon: '🎨' },
    { id: 'aspect', label: 'Aspect Ratio', icon: '📐' },
] as const;

type TabId = typeof tabs[number]['id'];

export default function EditImagePage() {
    const [activeTab, setActiveTab] = useState<TabId>('resize');

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Edit Image
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Resize, crop, rotate, apply filters, and adjust aspect ratios — all in one place. 100% client-side.
                </p>
            </div>

            {/* Tab Bar */}
            <div className="flex items-center justify-center">
                <div className="inline-flex items-center bg-card/80 backdrop-blur-sm border border-card-border rounded-2xl p-1.5 shadow-lg">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={clsx(
                                "flex items-center gap-2 px-5 py-2.5 text-sm font-bold rounded-xl transition-all duration-200",
                                activeTab === tab.id
                                    ? "bg-primary text-white shadow-md shadow-primary/30"
                                    : "text-text-muted hover:text-foreground hover:bg-white/5"
                            )}
                        >
                            <span className="text-base">{tab.icon}</span>
                            <span className="hidden sm:inline">{tab.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Tab Content */}
            <div className="min-h-[400px]">
                {activeTab === 'resize' && <ImageResizer />}
                {activeTab === 'crop' && <ImageCropper />}
                {activeTab === 'transform' && <ImageTransformer />}
                {activeTab === 'filters' && <ImageFilters />}
                {activeTab === 'aspect' && <AspectRatioChanger />}
            </div>
        </div>
    );
}
