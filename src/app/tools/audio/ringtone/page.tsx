"use client";
import React from 'react';
import { RingtoneMaker } from './RingtoneMaker';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Ringtone Maker
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Create custom ringtones for iPhone (.m4r) and Android (.mp3). Trim, fade, and export.
                </p>
            </div>

            <RingtoneMaker />

            <ToolFAQ
                items={[
                    {
                        question: "Why .m4r for iPhone?",
                        answer: "Apple uses the .m4r format for ringtones. It's essentially an AAC file used specifically for this purpose."
                    },
                    {
                        question: "How long should a ringtone be?",
                        answer: "Most phones limit ringtones to 30 or 40 seconds. We recommend keeping it under 30 seconds for best compatibility."
                    }
                ]}
            />
        </div>
    );
}
