"use client";
import React from 'react';
import { AudioCompressor } from './AudioCompressor';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Audio Compressor
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Reduce audio file size without significant quality loss.
                </p>
            </div>

            <AudioCompressor />

            <ToolFAQ
                items={[
                    {
                        question: "Which bitrate should I choose?",
                        answer: "128k is good for music. 64k or 96k is fine for voice recordings."
                    },
                    {
                        question: "Does it support formats other than MP3?",
                        answer: "It accepts many input formats but outputs as MP3 for maximum compatibility and size reduction."
                    }
                ]}
            />
        </div>
    );
}
