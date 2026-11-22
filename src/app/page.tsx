import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { AOSInit } from '@/components/AOSInit';
import { HomeFAQSection } from '@/components/HomeFAQSection';
import { SITE_URL } from '@/config/seo';

export const metadata: Metadata = {
    title: 'MegaBox - Free Online Media Engineering Suite | 100% Client-Side',
    description: 'Fast, secure, and free online tools for Image, Audio, Video, and PDF processing. Over 40+ specialized tools that run entirely in your browser with zero server uploads.',
    keywords: [
        'online media tools', 'image compressor', 'pdf merger', 'video converter',
        'audio trimmer', 'client-side tools', 'privacy tools', 'free web utilities'
    ],
    alternates: {
        canonical: SITE_URL,
    },
    openGraph: {
        title: 'MegaBox - Free Online Media Engineering Suite | 100% Client-Side',
        description: 'Fast, secure, and free online tools for Image, Audio, Video, and PDF processing without server uploads.',
        url: SITE_URL,
        siteName: 'MegaBox',
        type: 'website',
    },
};

export default function Home() {
    return (
        <div className="overflow-x-hidden">
            <AOSInit />

            {/* SEO Structured Data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "WebApplication",
                        "name": "MegaBox",
                        "url": SITE_URL,
                        "description": "Premium 40+ all-in-one media and developer tools. Fast, secure, and processing happens locally in your browser.",
                        "applicationCategory": "MultimediaApplication",
                        "operatingSystem": "All (Web Browser)",
                        "offers": {
                            "@type": "Offer",
                            "price": "0",
                            "priceCurrency": "USD"
                        }
                    })
                }}
            />

            {/* Hero Section */}
            <section className="relative text-center py-20 sm:py-24 flex flex-col items-center justify-center overflow-hidden" style={{ minHeight: 'calc(100dvh - 4rem)' }}>
                {/* Dynamic Background */}
                <div className="absolute inset-0 -z-10" aria-hidden="true">
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                    <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary/20 opacity-20 blur-[100px]"></div>
                    <div className="absolute right-0 top-0 -z-10 h-[500px] w-[500px] bg-purple-500/10 opacity-30 blur-[120px] rounded-full animate-pulse delay-700"></div>
                    <div className="absolute bottom-0 left-0 -z-10 h-[400px] w-[400px] bg-blue-500/10 opacity-30 blur-[120px] rounded-full animate-pulse delay-1000"></div>
                </div>

                <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 md:px-12">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight text-foreground text-balance drop-shadow-sm">
                        <span className="block" data-aos="fade-up">Master your</span>
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-emerald-400 to-blue-500 animate-gradient-x drop-shadow-2xl pb-2" data-aos="fade-up" data-aos-delay="200">
                            Digital Visuals
                        </span>
                    </h1>

                    <p className="mt-6 sm:mt-8 text-base sm:text-lg md:text-xl text-text-muted max-w-3xl mx-auto opacity-90 leading-relaxed" data-aos="fade-up" data-aos-delay="400">
                        Fast, secure, and entirely client-side. The ultimate browser-based engineering suite for developers, creators, and professionals.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 pt-10 sm:pt-12">
                        <div data-aos="fade-up" data-aos-delay="600" className="w-full sm:w-auto">
                            <Link href="/tools/image/compress" className="group relative bg-primary hover:bg-primary-hover text-white px-8 py-3.5 rounded-full font-bold transition-all hover:scale-105 shadow-[0_0_40px_-10px_rgba(var(--primary-rgb),0.5)] text-sm uppercase tracking-widest overflow-hidden flex items-center justify-center min-h-[44px]">
                                <span className="relative z-10 flex items-center gap-3">
                                    Start Compressing
                                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                    </svg>
                                </span>
                                <div className="absolute inset-0 rounded-full ring-2 ring-white/20 group-hover:ring-white/40 transition-all duration-500" />
                                <div className="absolute -inset-full top-0 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
                            </Link>
                        </div>
                        <div data-aos="fade-up" data-aos-delay="800" className="w-full sm:w-auto">
                            <Link href="#tools" className="group flex items-center justify-center gap-2 text-foreground font-medium transition-all px-8 py-3.5 rounded-full bg-card border border-card-border hover:border-primary/50 hover:shadow-lg hover:-translate-y-0.5 text-sm min-h-[44px]">
                                <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                                Explore 40+ Tools
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute top-1/4 left-10 md:left-20 animate-float delay-100 hidden lg:block opacity-60" aria-hidden="true">
                    <div className="bg-card/30 backdrop-blur-md p-4 rounded-2xl border border-white/10 shadow-xl rotate-12">
                        <span className="text-4xl">⚡</span>
                    </div>
                </div>
                <div className="absolute bottom-1/4 right-10 md:right-20 animate-float-reverse delay-500 hidden lg:block opacity-60" aria-hidden="true">
                    <div className="bg-card/30 backdrop-blur-md p-4 rounded-2xl border border-white/10 shadow-xl -rotate-12">
                        <span className="text-4xl">🔒</span>
                    </div>
                </div>
            </section>

            {/* Popular Tools Section */}
            <section id="tools" className="py-20 sm:py-24" data-aos="fade-up" aria-label="Popular Media Tools">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 space-y-8">
                    <div className="text-center space-y-4">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-primary uppercase">
                            Most Popular Tools
                        </h2>
                        <p className="text-text-muted text-base sm:text-lg">
                            The browser utilities creators and developers use every day.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                        {[
                            { name: "Image Compressor", href: "/tools/image/compress", icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>, desc: "Reduce file size up to 90% without losing quality. Supports JPEG, PNG, WebP, and AVIF." },
                            { name: "Image Converter", href: "/tools/image/convert", icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="16 3 21 3 21 8" /><line x1="4" y1="20" x2="21" y2="3" /><polyline points="21 16 21 21 16 21" /><line x1="15" y1="15" x2="21" y2="21" /><line x1="4" y1="4" x2="9" y2="9" /></svg>, desc: "Convert between formats instantly. PNG, JPG, WebP, AVIF, TIFF, BMP, and ICO." },
                            { name: "Compress PDF", href: "/tools/pdf/compress", icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="12" y1="18" x2="12" y2="12" /><line x1="9" y1="15" x2="15" y2="15" /></svg>, desc: "Shrink PDF document size for email attachments and web uploads with zero server uploads." },
                            { name: "Merge PDF", href: "/tools/pdf/merge", icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M10 12h4" /><path d="M12 10v4" /></svg>, desc: "Combine multiple PDF files into one clean document with drag-and-drop page reordering." },
                            { name: "Video Compressor", href: "/tools/video/compress", icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="12" y1="18" x2="12" y2="12" /><line x1="9" y1="15" x2="15" y2="15" /></svg>, desc: "Compress large MP4, WebM, and MOV videos using browser-based FFmpeg WebAssembly." },
                            { name: "Audio Trimmer", href: "/tools/audio/trim", icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><line x1="20" y1="4" x2="8.12" y2="15.88" /><line x1="14.47" y1="14.48" x2="20" y2="20" /><line x1="8.12" y1="8.12" x2="12" y2="12" /></svg>, desc: "Cut audio files and songs with visual waveform preview, fade effects, and instant export." },
                        ].map((tool, i) => (
                            <Link
                                key={i}
                                href={tool.href}
                                className="group relative bg-card border border-card-border p-6 sm:p-8 rounded-3xl hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 shadow-lg overflow-hidden flex flex-col justify-between h-full"
                                data-aos="fade-up"
                                data-aos-delay={i * 100}
                            >
                                <div className="relative z-10 space-y-4">
                                    <div className="w-12 h-12 text-primary bg-primary/10 p-2.5 rounded-2xl group-hover:scale-110 transition-transform duration-300 flex items-center justify-center">
                                        {tool.icon}
                                    </div>
                                    <h3 className="text-xl font-black text-foreground group-hover:text-primary transition-colors">{tool.name}</h3>
                                    <p className="text-text-muted font-medium text-sm sm:text-base leading-relaxed">{tool.desc}</p>
                                </div>
                                <div className="mt-6 pt-4 border-t border-card-border/50 flex items-center gap-1.5 text-xs font-bold text-primary">
                                    <span>Use Tool Free</span>
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><polyline points="9 18 15 12 9 6" /></svg>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Use Cases */}
            <section className="py-20 sm:py-24 max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12" data-aos="fade-up" aria-label="Use Cases">
                <div className="bg-gradient-to-br from-card to-background border border-card-border rounded-[2.5rem] sm:rounded-[3rem] p-8 sm:p-12 md:p-16 overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32" aria-hidden="true" />

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center relative z-10">
                        <div className="space-y-6 sm:space-y-8">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-primary">
                                Built for every modern workflow.
                            </h2>
                            <div className="space-y-5">
                                {[
                                    { role: "Developers & Engineers", use: "Batch generate optimized WebP/AVIF assets, Base64 strings, and multi-size favicon.ico packages." },
                                    { role: "Photographers & Creators", use: "Batch resize, crop, strip EXIF metadata, and watermark thousands of photos before delivery." },
                                    { role: "Business & Legal Professionals", use: "Securely merge, split, password protect, and compress confidential PDFs with 0% data leakage." },
                                ].map((uc, i) => (
                                    <div key={i} className="flex gap-4" data-aos="fade-up" data-aos-delay={i * 100}>
                                        <div className="w-1.5 min-h-[3rem] bg-primary/30 rounded-full shrink-0" />
                                        <div>
                                            <h3 className="font-black text-foreground text-base sm:text-lg">{uc.role}</h3>
                                            <p className="text-text-muted text-sm leading-relaxed">{uc.use}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 sm:gap-4">
                            {[
                                { value: "Unlimited", label: "Files Processed", color: "text-primary", bg: "bg-primary/10" },
                                { value: "100%", label: "Privacy Preserved", color: "text-emerald-500", bg: "bg-emerald-500/10" },
                                { value: "Local", label: "Client-Side Engine", color: "text-blue-500", bg: "bg-blue-500/10" },
                                { value: "40+", label: "Specialized Tools", color: "text-violet-500", bg: "bg-violet-500/10" },
                            ].map((stat, i) => (
                                <div key={i} className={`${stat.bg} shadow-md border border-border/50 rounded-2xl p-5 sm:p-6 text-center hover:scale-105 transition-transform duration-300`}>
                                    <p className={`text-2xl sm:text-3xl font-black ${stat.color} mb-1`}>{stat.value}</p>
                                    <p className="text-xs text-text-muted font-bold">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-20 sm:py-24" data-aos="fade-up" aria-label="Why Choose MegaBox">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12">
                    <div className="text-center mb-12 sm:mb-16 space-y-4">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-primary uppercase">
                            Why MegaBox?
                        </h2>
                        <p className="text-text-muted text-base sm:text-lg max-w-2xl mx-auto">
                            No servers, no cloud queues, no uploads. Just pure client-side performance.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                        {[
                            { title: "100% Privacy", desc: "Files never leave your device. All processing happens locally in your browser memory.", icon: "🔒" },
                            { title: "Blazing Fast", desc: "Powered by WebAssembly and SIMD for native-level performance without server upload lag.", icon: "⚡" },
                            { title: "Free Forever", desc: "Professional-grade tools available to everyone, completely free with no watermarks.", icon: "💎" },
                            { title: "Unlimited Files", desc: "Process entire folders with dozens of images and documents. No artificial restrictions.", icon: "🚀" },
                            { title: "Zero Bandwidth Waste", desc: "Save cellular data and time. Heavy media processing happens right on your machine.", icon: "💾" },
                            { title: "Works Offline", desc: "Once loaded, MegaBox tools function completely offline even without an internet connection.", icon: "🌐" },
                        ].map((item, i) => (
                            <div key={i} className="bg-card border border-card-border p-6 sm:p-8 rounded-3xl hover:border-primary/30 transition-all hover:-translate-y-1 shadow-lg" data-aos="fade-up" data-aos-delay={i * 100}>
                                <div className="text-4xl mb-4 sm:mb-6" aria-hidden="true">{item.icon}</div>
                                <h3 className="text-lg sm:text-xl font-black text-foreground mb-2 sm:mb-3">{item.title}</h3>
                                <p className="text-text-muted font-medium text-sm sm:text-base leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Technology Stack */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-20 items-center px-4 sm:px-6 md:px-12 py-20 sm:py-24 max-w-[1400px] mx-auto" data-aos="fade-up" aria-label="Technology Stack">
                <div className="space-y-8 sm:space-y-10">
                    <div className="space-y-4">
                        <span className="text-xs font-black text-primary uppercase tracking-[0.4em]">Technology Stack</span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-primary leading-tight">
                            Hardware Accelerated. <br /> Zero Compromise.
                        </h2>
                        <p className="text-base sm:text-lg text-text-muted font-medium leading-relaxed">
                            MegaBox isn&apos;t just another SaaS. It is a localized engineering suite that runs directly in your hardware via WebAssembly and Web Workers.
                        </p>
                    </div>

                    <div className="space-y-6">
                        {[
                            { title: "Browser-Native WebAssembly", desc: "Desktop-class media codecs (FFmpeg, Canvas, LibPDF) running inside safe browser sandboxes." },
                            { title: "Multi-Threaded Web Workers", desc: "Non-blocking background workers distribute intensive operations across all CPU cores." },
                            { title: "Independent Offline Execution", desc: "Local memory caching enables complete processing even when disconnected from the web." }
                        ].map((feature) => (
                            <div key={feature.title} className="flex gap-4 items-start" data-aos="fade-up">
                                <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" aria-hidden="true" />
                                <div className="space-y-1">
                                    <h3 className="text-sm sm:text-base font-black text-foreground uppercase tracking-wider">{feature.title}</h3>
                                    <p className="text-xs sm:text-sm text-text-muted leading-relaxed">{feature.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="relative group">
                    <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-[3rem] sm:rounded-[4rem] blur-2xl group-hover:opacity-100 opacity-60 transition-opacity" aria-hidden="true" />
                    <div className="relative bg-card border border-card-border p-8 rounded-[3rem] sm:rounded-[4rem] shadow-2xl overflow-hidden aspect-[4/3] flex items-center justify-center text-center">
                        <div className="space-y-4">
                            <p className="text-3xl sm:text-4xl font-black text-foreground">40+ In-Browser Tools</p>
                            <p className="text-xs sm:text-sm text-primary font-black uppercase tracking-widest">100% User Owned &amp; Protected Data</p>
                            <div className="flex justify-center gap-2 pt-4">
                                <span className="px-3 py-1 rounded-lg bg-primary/10 text-primary text-xs font-bold">Image</span>
                                <span className="px-3 py-1 rounded-lg bg-primary/10 text-primary text-xs font-bold">PDF</span>
                                <span className="px-3 py-1 rounded-lg bg-primary/10 text-primary text-xs font-bold">Video</span>
                                <span className="px-3 py-1 rounded-lg bg-primary/10 text-primary text-xs font-bold">Audio</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 sm:py-24" data-aos="fade-up" aria-label="Creator Reviews">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-center text-primary uppercase mb-12 sm:mb-16">
                        Loved by Creators &amp; Engineers
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { name: "Alex Chen", role: "Creative Director", text: "The speed is just unreal. I compressed an entire photoshoot's worth of assets in seconds with zero uploads." },
                            { name: "Sarah Miller", role: "Frontend Dev", text: "Finally, a tool that respects privacy. I can compress confidential client assets without worry." },
                            { name: "Jordan K.", role: "Photographer", text: "Calculates EXIF data and strips metadata perfectly. Essential for my daily workflow." },
                            { name: "Emily R.", role: "UI Designer", text: "MegaBox saved my deadline. Batch resizing 500+ icons took literally 3 seconds." },
                            { name: "David L.", role: "Full Stack Dev", text: "The Base64 encoder and ICO generator are lifesavers. No more sketchy online ads." },
                            { name: "Michael T.", role: "Content Creator", text: "I use the Video compressor and Audio trimmer daily. Fast, simple, and clean results." },
                        ].map((t, i) => (
                            <div key={i} className="bg-card border border-card-border p-6 sm:p-8 rounded-3xl hover:border-primary/30 transition-all shadow-lg flex flex-col justify-between" data-aos="fade-up" data-aos-delay={i * 100}>
                                <div>
                                    <div className="flex gap-1 text-yellow-400 text-lg mb-3" aria-label="5 out of 5 stars">★★★★★</div>
                                    <p className="text-text-muted font-medium text-sm sm:text-base leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>
                                </div>
                                <div>
                                    <p className="font-bold text-foreground text-sm sm:text-base">{t.name}</p>
                                    <p className="text-xs text-text-muted uppercase tracking-wider">{t.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <div className="py-20 sm:py-24 max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12">
                <HomeFAQSection />
            </div>
        </div>
    );
}
