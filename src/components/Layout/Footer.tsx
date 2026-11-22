import React from 'react';
import Link from 'next/link';

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full border-t border-card-border bg-card/30 backdrop-blur-sm mt-auto" aria-labelledby="footer-heading">
            <h2 id="footer-heading" className="sr-only">Footer</h2>
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Main Footer Grid */}
                <div className="py-12 lg:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">

                    {/* Brand & Value Proposition (spans 2 cols on lg) */}
                    <div className="space-y-4 lg:col-span-2">
                        <Link href="/" className="inline-flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg">
                            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform duration-200">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" aria-hidden="true">
                                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                                    <circle cx="8.5" cy="8.5" r="1.5" />
                                    <polyline points="21 15 16 10 5 21" />
                                </svg>
                            </div>
                            <span className="text-xl font-black tracking-tight text-foreground">MegaBox</span>
                        </Link>
                        <p className="text-sm text-text-muted leading-relaxed max-w-sm">
                            Professional, private media and developer tools that run entirely in your web browser. Zero server uploads, instant WebAssembly processing, and completely free.
                        </p>
                        <div className="pt-2">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-3">Core Privacy &amp; Speed Guarantees</h3>
                            <ul className="space-y-2 text-xs text-text-muted">
                                <li className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
                                    <span>100% Client-Side Processing</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
                                    <span>Zero Data Stored on External Servers</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
                                    <span>Free &amp; Unlimited File Transformations</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
                                    <span>Works Offline via Service Workers</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Image Tools */}
                    <div className="space-y-3">
                        <Link href="/tools/image" className="block text-sm font-black uppercase tracking-wider text-foreground hover:text-primary transition-colors">
                            Image Tools
                        </Link>
                        <ul className="space-y-1 text-sm text-text-muted" role="list">
                            <li><Link href="/tools/image/compress" className="inline-block py-1 hover:text-primary transition-colors">Image Compressor</Link></li>
                            <li><Link href="/tools/image/convert" className="inline-block py-1 hover:text-primary transition-colors">Image Converter</Link></li>
                            <li><Link href="/tools/image/edit" className="inline-block py-1 hover:text-primary transition-colors">Image Editor</Link></li>
                            <li><Link href="/tools/image/resize" className="inline-block py-1 hover:text-primary transition-colors">Image Resizer</Link></li>
                            <li><Link href="/tools/image/crop" className="inline-block py-1 hover:text-primary transition-colors">Image Cropper</Link></li>
                            <li><Link href="/tools/image/filters" className="inline-block py-1 hover:text-primary transition-colors">Photo Filters</Link></li>
                            <li><Link href="/tools/image/watermark" className="inline-block py-1 hover:text-primary transition-colors">Add Watermark</Link></li>
                            <li>
                                <Link href="/tools/image" className="inline-flex items-center gap-1 py-1 text-xs font-semibold text-primary hover:underline">
                                    View all 16 tools &rarr;
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* PDF Tools */}
                    <div className="space-y-3">
                        <Link href="/tools/pdf" className="block text-sm font-black uppercase tracking-wider text-foreground hover:text-primary transition-colors">
                            PDF Tools
                        </Link>
                        <ul className="space-y-1 text-sm text-text-muted" role="list">
                            <li><Link href="/tools/pdf/merge" className="inline-block py-1 hover:text-primary transition-colors">Merge PDF</Link></li>
                            <li><Link href="/tools/pdf/split" className="inline-block py-1 hover:text-primary transition-colors">Split PDF</Link></li>
                            <li><Link href="/tools/pdf/compress" className="inline-block py-1 hover:text-primary transition-colors">Compress PDF</Link></li>
                            <li><Link href="/tools/pdf/watermark" className="inline-block py-1 hover:text-primary transition-colors">Watermark PDF</Link></li>
                            <li><Link href="/tools/pdf/rotate" className="inline-block py-1 hover:text-primary transition-colors">Rotate PDF</Link></li>
                            <li><Link href="/tools/pdf/protect" className="inline-block py-1 hover:text-primary transition-colors">Protect PDF</Link></li>
                            <li><Link href="/tools/pdf/organize" className="inline-block py-1 hover:text-primary transition-colors">Organize Pages</Link></li>
                            <li>
                                <Link href="/tools/pdf" className="inline-flex items-center gap-1 py-1 text-xs font-semibold text-primary hover:underline">
                                    View all 7 PDF tools &rarr;
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Audio & Video Tools */}
                    <div className="space-y-3">
                        <div className="space-y-3">
                            <Link href="/tools/video" className="block text-sm font-black uppercase tracking-wider text-foreground hover:text-primary transition-colors">
                                Video Tools
                            </Link>
                            <ul className="space-y-1 text-sm text-text-muted" role="list">
                                <li><Link href="/tools/video/compress" className="inline-block py-1 hover:text-primary transition-colors">Compress Video</Link></li>
                                <li><Link href="/tools/video/convert" className="inline-block py-1 hover:text-primary transition-colors">Convert Video</Link></li>
                                <li><Link href="/tools/video/trim" className="inline-block py-1 hover:text-primary transition-colors">Trim Video</Link></li>
                                <li><Link href="/tools/video/gif" className="inline-block py-1 hover:text-primary transition-colors">Video to GIF</Link></li>
                            </ul>
                        </div>
                        <div className="pt-2 space-y-3">
                            <Link href="/tools/audio" className="block text-sm font-black uppercase tracking-wider text-foreground hover:text-primary transition-colors">
                                Audio Tools
                            </Link>
                            <ul className="space-y-1 text-sm text-text-muted" role="list">
                                <li><Link href="/tools/audio/compress" className="inline-block py-1 hover:text-primary transition-colors">Compress Audio</Link></li>
                                <li><Link href="/tools/audio/convert" className="inline-block py-1 hover:text-primary transition-colors">Convert Audio</Link></li>
                                <li><Link href="/tools/audio/trim" className="inline-block py-1 hover:text-primary transition-colors">Trim Audio</Link></li>
                                <li><Link href="/tools/audio/merge" className="inline-block py-1 hover:text-primary transition-colors">Merge Audio</Link></li>
                            </ul>
                        </div>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="py-6 border-t border-card-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-text-muted text-center sm:text-left">
                        &copy; {currentYear} MegaBox. All file operations occur locally in your browser.
                    </p>
                    <nav aria-label="Secondary Footer Navigation" className="flex flex-wrap items-center justify-center gap-6 text-xs text-text-muted">
                        <Link href="/tools/image" className="hover:text-primary transition-colors">Image Suite</Link>
                        <Link href="/tools/pdf" className="hover:text-primary transition-colors">PDF Suite</Link>
                        <Link href="/tools/video" className="hover:text-primary transition-colors">Video Suite</Link>
                        <Link href="/tools/audio" className="hover:text-primary transition-colors">Audio Suite</Link>
                    </nav>
                </div>
            </div>
        </footer>
    );
}
