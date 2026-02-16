"use client";
import React from 'react';
import Link from 'next/link';
import { menuItems } from '@/constants/navigation';

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full border-t border-card-border bg-card/30 backdrop-blur-sm mt-auto">
            <div className="container mx-auto max-w-7xl ">

                {/* Main Footer */}
                <div className="py-12 grid grid-cols-1 md:grid-cols-3 gap-10">

                    {/* Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></svg>
                            </div>
                            <span className="text-lg font-black tracking-tighter text-foreground">MegaBox</span>
                        </div>
                        <p className="text-sm text-text-muted leading-relaxed max-w-xs">
                            Professional image processing tools that run entirely in your browser. No uploads, no servers your files stay private.
                        </p>
                    </div>

                    {/* Tools */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-black uppercase tracking-widest text-foreground">Tools</h3>
                        <div className="grid grid-cols-2 gap-2">
                            {[
                                { title: 'Image Compressor', href: '/tools/image/compress' },
                                { title: 'Image Converter', href: '/tools/image/convert' },
                                { title: 'Image Editor', href: '/tools/image/edit' },
                                { title: 'Image Resizer', href: '/tools/image/resize' },
                                { title: 'Image Cropper', href: '/tools/image/crop' },
                                { title: 'Rotate & Flip', href: '/tools/image/transform' },
                                { title: 'Image Filters', href: '/tools/image/filters' },
                                { title: 'Aspect Ratio', href: '/tools/image/aspect-ratio' },
                                { title: 'Watermark', href: '/tools/image/watermark' },
                                { title: 'EXIF Viewer', href: '/tools/image/exif' },
                                { title: 'Image to Base64', href: '/tools/image/base64' },
                                { title: 'Color Picker', href: '/tools/image/color-picker' },
                                { title: 'ICO Generator', href: '/tools/image/ico-generator' },
                            ].map((tool) => (
                                <Link
                                    key={tool.href}
                                    href={tool.href}
                                    className="text-sm text-text-muted hover:text-primary transition-colors duration-200 py-1"
                                >
                                    {tool.title}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Info */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-black uppercase tracking-widest text-foreground">Why MegaBox?</h3>
                        <ul className="space-y-2.5 text-sm text-text-muted">
                            <li className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-success shrink-0" />
                                100% Client-Side Processing
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-success shrink-0" />
                                No File Uploads Required
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-success shrink-0" />
                                Free &amp; Unlimited Usage
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-success shrink-0" />
                                Works Offline
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="py-5 border-t border-card-border/50 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-xs text-text-muted">
                        &copy; {currentYear} MegaBox. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
