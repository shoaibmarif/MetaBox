"use client";
import React from 'react';
import { AudioConverter } from './AudioConverter';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Audio Converter
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Convert audio files to MP3, WAV, AAC, OGG, or M4A.
                </p>
            </div>

            <AudioConverter />

            <ToolFAQ
                items={[
                    {
                        question: "Is it lossless?",
                        answer: "WAV is lossless. MP3, AAC, and OGG are compressed formats."
                    },
                    {
                        question: "Can I convert video to audio?",
                        answer: "No, please use our Video to Audio tool for that (coming soon). This tool is for audio-to-audio conversion."
                    }
                ]}
            />
        </div>
    );
}
