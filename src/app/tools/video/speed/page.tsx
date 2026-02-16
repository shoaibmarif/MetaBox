"use client";
import React from 'react';
import { VideoSpeed } from './VideoSpeed';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Video Speed Controller
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Speed up or slow down videos. Supports 0.25x to 4x.
                </p>
            </div>

            <VideoSpeed />

            <ToolFAQ
                items={[
                    {
                        question: "Does it change the audio pitch?",
                        answer: "No, we use advanced algorithms to keep the audio pitch normal, even when speeding up."
                    },
                    {
                        question: "Can I make it even faster than 4x?",
                        answer: "Currently we limit it to 4x for stability, but you can process the same file multiple times."
                    }
                ]}
            />
        </div>
    );
}
