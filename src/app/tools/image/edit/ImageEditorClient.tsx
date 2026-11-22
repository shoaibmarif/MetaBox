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

export function ImageEditorClient() {
    const [activeTab, setActiveTab] = useState<TabId>('resize');

    return (
        <div className="space-y-6">
            {/* Tab Bar */}
            <div className="flex items-center justify-center">
                <div className="inline-flex items-center bg-card/80 backdrop-blur-sm border border-card-border rounded-2xl p-1.5 shadow-lg overflow-x-auto max-w-full">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={clsx(
                                "flex items-center gap-2 px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all duration-200 min-h-[44px]",
                                activeTab === tab.id
                                    ? "bg-primary text-white shadow-md shadow-primary/30"
                                    : "text-text-muted hover:text-foreground hover:bg-white/5"
                            )}
                        >
                            <span className="text-base">{tab.icon}</span>
                            <span>{tab.label}</span>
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
