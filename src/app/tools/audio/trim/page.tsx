"use client";
import React from 'react';
import { AudioTrimmer } from './AudioTrimmer';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Audio Trimmer
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Cut MP3, WAV, and other audio files online.
                </p>
            </div>

            <AudioTrimmer />

            <ToolFAQ
                items={[
                    {
                        question: "Is it precise?",
                        answer: "Yes, you can set the start and end times down to the millisecond."
                    },
                    {
                        question: "Does it re-encode?",
                        answer: "Yes, to ensure clean cuts, we re-encode the audio to high-quality MP3."
                    }
                ]}
            />
        </div>
    );
}
