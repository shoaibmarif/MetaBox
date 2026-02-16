"use client";
import React, { useState } from 'react';
import { usePlaceholder } from '@/hooks/usePlaceholder';
import { Button } from '@/components/Button';
import { Slider } from '@/components/Slider';

export function ImagePlaceholder() {
    const { config, setConfig, imageUrl, isGenerating } = usePlaceholder();
    const [copied, setCopied] = useState(false);

    const handleDownload = () => {
        if (!imageUrl) return;
        const a = document.createElement('a');
        a.href = imageUrl;
        a.download = `placeholder-${config.width}x${config.height}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    const copyDataUrl = () => {
        if (imageUrl) {
            navigator.clipboard.writeText(imageUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Controls */}
            <div className="lg:col-span-1 space-y-6 bg-card border border-card-border rounded-2xl p-6">
                <h3 className="font-bold text-lg">Configuration</h3>

                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-text-muted uppercase">Width</label>
                            <input
                                type="number"
                                value={config.width}
                                onChange={(e) => setConfig(c => ({ ...c, width: Number(e.target.value) }))}
                                className="w-full bg-card-bg border border-card-border rounded px-3 py-2"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-text-muted uppercase">Height</label>
                            <input
                                type="number"
                                value={config.height}
                                onChange={(e) => setConfig(c => ({ ...c, height: Number(e.target.value) }))}
                                className="w-full bg-card-bg border border-card-border rounded px-3 py-2"
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-bold text-text-muted uppercase">Text</label>
                        <input
                            type="text"
                            value={config.text}
                            onChange={(e) => setConfig(c => ({ ...c, text: e.target.value }))}
                            placeholder={`${config.width}x${config.height}`}
                            className="w-full bg-card-bg border border-card-border rounded px-3 py-2"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-text-muted uppercase">Background</label>
                            <div className="flex gap-2">
                                <input
                                    type="color"
                                    value={config.bgColor}
                                    onChange={(e) => setConfig(c => ({ ...c, bgColor: e.target.value }))}
                                    className="h-10 w-full rounded bg-transparent cursor-pointer"
                                />
                            </div>
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-text-muted uppercase">Text Color</label>
                            <div className="flex gap-2">
                                <input
                                    type="color"
                                    value={config.textColor}
                                    onChange={(e) => setConfig(c => ({ ...c, textColor: e.target.value }))}
                                    className="h-10 w-full rounded bg-transparent cursor-pointer"
                                />
                            </div>
                        </div>
                    </div>

                    <Slider label="Font Size (px)" value={config.fontSize} min={10} max={200} onChange={(v) => setConfig(c => ({ ...c, fontSize: v }))} />

                </div>

                <div className="pt-4 border-t border-card-border space-y-3">
                    <Button onClick={handleDownload} className="w-full px-6 py-3 text-lg">Download Image</Button>
                    <Button variant="secondary" onClick={copyDataUrl} className="w-full text-sm">
                        {copied ? "Copied!" : "Copy Data URL"}
                    </Button>
                </div>
            </div>

            {/* Preview */}
            <div className="lg:col-span-2 bg-card border border-card-border rounded-2xl p-8 flex items-center justify-center overflow-auto min-h-[400px] bg-[url('/transparent-bg.png')]">
                {imageUrl ? (
                    <img src={imageUrl} alt="Placeholder" className="max-w-none shadow-2xl border border-black/10" />
                ) : (
                    <div className="animate-pulse w-64 h-64 bg-gray-200 rounded"></div>
                )}
            </div>
        </div>
    );
}
