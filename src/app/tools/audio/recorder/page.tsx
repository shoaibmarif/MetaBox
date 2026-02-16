"use client";
import React from 'react';
import { AudioRecorder } from './AudioRecorder';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Audio Recorder
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Record voice or audio directly from your microphone. No installation required.
                </p>
            </div>

            <AudioRecorder />

            <ToolFAQ
                items={[
                    {
                        question: "Where is the recording saved?",
                        answer: "The recording is processed locally in your browser and you can download it to your device."
                    },
                    {
                        question: "Is there a time limit?",
                        answer: "No, you can record as long as you want, provided your device has enough memory."
                    }
                ]}
            />
        </div>
    );
}
