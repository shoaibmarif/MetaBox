"use client";
import React from 'react';
import { AudioSpeed } from './AudioSpeed';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Audio Speed & Reverse
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Change playback speed or reverse your audio files.
                </p>
            </div>

            <AudioSpeed />

            <ToolFAQ
                items={[
                    {
                        question: "Does changing speed affect pitch?",
                        answer: "No! We use advanced algorithms to preserve the original pitch even when changing speed."
                    },
                    {
                        question: "Can I make it super fast?",
                        answer: "We support up to 2x speed in the UI, but the underlying engine can handle more. We limit it to ensure quality."
                    }
                ]}
            />
        </div>
    );
}
