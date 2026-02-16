"use client";
import React from 'react';
import { VideoAudioManager } from './VideoAudioManager';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Video Audio Manager
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Remove audio from video or replace it with a new track.
                </p>
            </div>

            <VideoAudioManager />

            <ToolFAQ
                items={[
                    {
                        question: "Does removing audio reduce file size?",
                        answer: "Yes, removing the audio track will slightly reduce the file size."
                    },
                    {
                        question: "Does replacing audio re-encode the video?",
                        answer: "No! We copy the video stream directly, so there is NO quality loss to the video. Only the audio is processed."
                    }
                ]}
            />
        </div>
    );
}
