"use client";
import React, { useState, useEffect, useRef } from 'react';
import { useAudioRecorder } from '@/hooks/useAudioRecorder';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import clsx from 'clsx';
// Reuse converter utils if we want to convert to MP3, 
// but for simplicity, we'll download as WebM/WAV first. 
// Adding conversion would be a nice bonus later.

export function AudioRecorder() {
    const {
        isRecording,
        isPaused,
        recordingTime,
        audioBlob,
        startRecording,
        stopRecording,
        pauseRecording,
        resumeRecording,
        clearRecording,
        hasPermission
    } = useAudioRecorder();

    const [audioUrl, setAudioUrl] = useState<string | null>(null);

    useEffect(() => {
        if (audioBlob) {
            const url = URL.createObjectURL(audioBlob);
            setAudioUrl(url);
            return () => URL.revokeObjectURL(url);
        } else {
            setAudioUrl(null);
        }
    }, [audioBlob]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        const ms = Math.floor((seconds % 1) * 100);
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
    };

    const handleDownload = () => {
        if (!audioBlob) return;
        saveAs(audioBlob, `recording-${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.webm`);
    };

    return (
        <div className="space-y-8 max-w-2xl mx-auto">
            <div className="bg-card border border-card-border rounded-2xl p-8 flex flex-col items-center gap-8 shadow-sm">

                {/* Timer Display */}
                <div className="font-mono text-5xl font-bold tabular-nums tracking-wider text-primary">
                    {formatTime(recordingTime)}
                </div>

                {/* Visualizer Placeholder (could be real later) */}
                <div className="w-full h-16 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center gap-1 overflow-hidden px-4">
                    {isRecording && !isPaused ? (
                        Array.from({ length: 20 }).map((_, i) => (
                            <div
                                key={i}
                                className="w-2 bg-primary/60 rounded-full animate-bounce"
                                style={{
                                    height: `${Math.random() * 80 + 20}%`,
                                    animationDuration: `${Math.random() * 0.5 + 0.5}s`,
                                    animationDelay: `${i * 0.05}s`
                                }}
                            />
                        ))
                    ) : (
                        <div className="text-text-muted text-sm">
                            {audioBlob ? "Recording Saved" : "Ready to Record"}
                        </div>
                    )}
                </div>

                {/* Controls */}
                <div className="flex items-center gap-4">
                    {!isRecording && !audioBlob && (
                        <Button
                            onClick={startRecording}
                            className="bg-red-500 hover:bg-red-600 w-16 h-16 rounded-full flex items-center justify-center shadow-lg transform hover:scale-105 transition-all"
                            title="Start Recording"
                        >
                            <div className="w-6 h-6 bg-white rounded-full" />
                        </Button>
                    )}

                    {isRecording && (
                        <>
                            {isPaused ? (
                                <Button
                                    onClick={resumeRecording}
                                    className="bg-primary hover:bg-primary/90 w-16 h-16 rounded-full flex items-center justify-center"
                                    title="Resume"
                                >
                                    ▶
                                </Button>
                            ) : (
                                <Button
                                    onClick={pauseRecording}
                                    className="bg-gray-500 hover:bg-gray-600 w-16 h-16 rounded-full flex items-center justify-center"
                                    title="Pause"
                                >
                                    ⏸
                                </Button>
                            )}

                            <Button
                                onClick={stopRecording}
                                className="bg-red-500 hover:bg-red-600 w-16 h-16 rounded-full flex items-center justify-center shadow-lg"
                                title="Stop"
                            >
                                <div className="w-6 h-6 bg-white rounded-sm" />
                            </Button>
                        </>
                    )}

                    {audioBlob && !isRecording && (
                        <div className="flex gap-4">
                            <Button variant="secondary" onClick={clearRecording}>
                                New Recording
                            </Button>
                            <Button onClick={handleDownload} className="bg-green-600 hover:bg-green-700">
                                Download
                            </Button>
                        </div>
                    )}
                </div>

                {hasPermission === false && (
                    <div className="text-red-500 text-sm mt-4 text-center bg-red-100 dark:bg-red-900/20 p-3 rounded-lg">
                        Microphone access denied. Please allow microphone access in your browser settings to use this tool.
                    </div>
                )}
            </div>

            {audioUrl && (
                <div className="bg-card border border-card-border rounded-xl p-4">
                    <audio controls src={audioUrl} className="w-full" />
                </div>
            )}
        </div>
    );
}
