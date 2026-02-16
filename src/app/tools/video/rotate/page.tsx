"use client";
import React from 'react';
import { VideoRotator } from './VideoRotator';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Video Rotator & Flipper
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Rotate video 90, 180, 270 degrees or flip horizontally/vertically.
                </p>
            </div>

            <VideoRotator />

            <ToolFAQ
                items={[
                    {
                        question: "Does it fix phone videos?",
                        answer: "Yes, if your phone video is sideways, just rotate it 90 degrees."
                    },
                    {
                        question: "Can I combine flip and rotate?",
                        answer: "Yes, you can apply both at the same time."
                    }
                ]}
            />
        </div>
    );
}
