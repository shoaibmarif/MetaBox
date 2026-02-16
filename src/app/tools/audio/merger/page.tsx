"use client";
import React from 'react';
import { AudioMerger } from './AudioMerger';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Audio Merger
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Combine multiple audio files into a single track. Supports MP3, WAV, AAC, and more.
                </p>
            </div>

            <AudioMerger />

            <ToolFAQ
                items={[
                    {
                        question: "Does order matter?",
                        answer: "Yes! The files will be joined in the exact order shown in the list. Use the arrows to rearrange them."
                    },
                    {
                        question: "Can I mix different formats?",
                        answer: "Yes, you can merge MP3s with WAVs or AACs. The output will be a high-quality MP3."
                    },
                    {
                        question: "Is there a limit?",
                        answer: "Processing works directly in your browser. Merging many large files might require significant memory."
                    }
                ]}
            />
        </div>
    );
}
