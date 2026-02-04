"use client";
import React from 'react';
import Link from 'next/link';

export default function Home() {
  const tools = [
    {
      category: "Image Studio",
      description: "Lossless compression, multi-format conversion, and precise editing.",
      icon: "🖼️",
      items: [
        { name: "Compression", href: "/tools/image/compress", desc: "Reduce size without quality loss" },
        { name: "Converter", href: "/tools/image/convert", desc: "PNG, JPG, WebP, SVG, BMP, ICO" },
        { name: "ICO Generator", href: "/tools/image/ico-generator", desc: "Create multi-size favicons" },
        { name: "Resizer", href: "/tools/image/resize", desc: "Scale by pixels or percentage" },
        { name: "Watermark", href: "/tools/image/watermark", desc: "Brand your visual content" },
        { name: "EXIF Viewer", href: "/tools/image/exif", desc: "View and strip image metadata" },
      ]
    },
    {
      category: "Audio Lab",
      description: "Full-spectrum audio engineering and track manipulation.",
      icon: "🎵",
      items: [
        { name: "Converter", href: "/tools/audio/convert", desc: "MP3, WAV, FLAC, M4A, OGG" },
        { name: "Audio Reverse", href: "/tools/audio/reverse", desc: "Play tracks backwards" },
        { name: "Trimmer", href: "/tools/audio/trim", desc: "Cut and extract moments" },
        { name: "Merger", href: "/tools/audio/merge", desc: "Combine multiple audio files" },
        { name: "Volume & Fades", href: "/tools/audio/adjust", desc: "Control levels and transitions" },
        { name: "Extract from Video", href: "/tools/audio/extract", desc: "High-quality audio rip" },
      ]
    },
    {
      category: "Video Processing",
      description: "Professional-grade video optimization and creative effects.",
      icon: "🎬",
      items: [
        { name: "Converter", href: "/tools/video/convert", desc: "MP4, WebM, MKV, MOV, AVI" },
        { name: "Video Reverse", href: "/tools/video/reverse", desc: "Creative rewind effects" },
        { name: "Compressor", href: "/tools/video/compress", desc: "Optimize for web sharing" },
        { name: "Video to GIF", href: "/tools/video/gif", desc: "Animated loops in seconds" },
        { name: "Frame Extractor", href: "/tools/video/frame-extractor", desc: "Grab stills high-res" },
        { name: "Smart Presets", href: "/tools/video/presets", desc: "Discord/Twitter/Meta presets" },
      ]
    },
    {
        category: "Dev & Text",
        description: "Essential utilities for programmers and content creators.",
        icon: "💻",
        items: [
          { name: "Text Utilities", href: "/tools/text", desc: "Lorem, Case, JSON, Base64" },
          { name: "JSON Formatter", href: "/tools/text", desc: "Beautify and validate JSON" },
          { name: "Password Gen", href: "/tools/calculators/password", desc: "Secure crypt-gen" },
          { name: "Unit Converter", href: "/tools/calculators/units", desc: "Universal mapping" },
        ]
    }
  ];

  return (
    <div className="space-y-32 py-20 px-4 sm:px-10 max-w-[1400px] mx-auto overflow-x-hidden">
      {/* SEO Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "name": "MegaBox",
            "description": "Premium 30+ all-in-one media and developer tools. Fast, secure, and processing happens locally in your browser.",
            "applicationCategory": "MultimediaApplication",
            "operatingSystem": "Web",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "USD"
            }
          })
        }}
      />

      {/* Hero Section */}
      <section className="relative text-center space-y-12 py-16">
        {/* Abstract Background Orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full -z-10 opacity-20 pointer-events-none">
            <div className="absolute top-0 left-0 w-80 h-80 bg-primary rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-500 rounded-full blur-[120px] opacity-40 animate-pulse delay-700" />
        </div>

        <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.4em] mb-4 shadow-xl shadow-primary/5 animate-slide-up">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/40 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
          </span>
          Next-Generation Media Suite
        </div>
        
        <h1 className="text-7xl md:text-9xl font-black tracking-tight text-foreground leading-[0.85] text-balance animate-fade-in">
          Master your <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-emerald-400 to-primary-hover drop-shadow-2xl">Digital Media</span>
        </h1>
        
        <p className="text-lg md:text-2xl text-text-muted max-w-3xl mx-auto font-medium leading-relaxed opacity-90 animate-fade-in delay-200">
           Fast, secure, and entirely client-side. Professional engineering tools for over 30+ workflows directly in your browser.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 pt-10 animate-fade-in delay-300">
           <Link href="/tools/image/compress" className="group relative bg-primary hover:bg-primary-hover text-white px-12 py-6 rounded-3xl font-black transition-all hover:scale-105 shadow-2xl shadow-primary/40 text-sm uppercase tracking-[0.2em] overflow-hidden">
              <span className="relative z-10 flex items-center gap-2">
                 Get Started Free
                 <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              </span>
              <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:left-[100%] transition-all duration-700 pointer-events-none" />
           </Link>
           <Link href="/tools/video/reverse" className="px-10 py-5 text-foreground/60 hover:text-foreground font-black text-xs uppercase tracking-widest transition-colors flex items-center gap-3">
              Explore Video Reverse 
              <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-[8px]">New</span>
           </Link>
        </div>
      </section>

      {/* Detailed Component Catalog */}
      <section className="space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-4">
            <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-black tracking-tight text-foreground">Tools for Creators.</h2>
                <p className="text-text-muted font-bold max-w-md">Everything you need to process, convert, and optimize your assets without leaving the tab.</p>
            </div>
            <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-primary/60">
                <span className="w-12 h-[1px] bg-primary/20"></span>
                Scroll to Explore
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {tools.map((section, idx) => (
                <div 
                    key={section.category}
                    className="group bg-card/60 border border-card-border p-8 sm:p-12 rounded-[3.5rem] hover:border-primary/40 transition-all duration-500 hover:shadow-2xl relative overflow-hidden backdrop-blur-xl"
                >
                    <div className="flex items-start justify-between mb-10">
                        <div className="space-y-3">
                           <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-500">{section.icon}</div>
                           <h3 className="text-3xl font-black text-foreground tracking-tight">{section.category}</h3>
                           <p className="text-sm text-text-muted font-bold leading-relaxed max-w-sm">{section.description}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {section.items.map(item => (
                            <Link 
                                key={item.name} 
                                href={item.href}
                                className="p-5 rounded-3xl bg-background/40 border border-white/5 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 group/item flex flex-col gap-1"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="font-black text-[11px] text-foreground uppercase tracking-widest group-item-hover:text-primary transition-colors">
                                        {item.name}
                                    </span>
                                    <svg className="w-4 h-4 opacity-0 group-item-hover:opacity-100 group-item-hover:translate-x-1 transition-all text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                                </div>
                                <span className="text-[9px] text-text-muted font-medium line-clamp-1">{item.desc}</span>
                            </Link>
                        ))}
                    </div>
                    
                    {/* Background Detail */}
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
            ))}
        </div>
      </section>

      {/* Feature Showcase / Why Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center px-4">
          <div className="space-y-12">
              <div className="space-y-6">
                <h2 className="text-xs font-black text-primary uppercase tracking-[0.4em]">Technology Stack</h2>
                <h3 className="text-5xl md:text-6xl font-black text-foreground leading-[1.1]">Hardcore Privacy. <br/> Zero Compromise.</h3>
                <p className="text-lg text-text-muted font-medium leading-relaxed">
                    MegaBox isn't just another SaaS. It's a localized engineering suite that runs directly in your hardware via WebAssembly. No data ever leaves your computer.
                </p>
              </div>

              <div className="space-y-8">
                  {[
                      { title: "FFmpeg.wasm Engine", desc: "Native-speed audio and video processing using WASM and SharedArrayBuffer." },
                      { title: "Hardware Acceleration", desc: "SIMD and GPU-boosted image operations for near-instant results." },
                      { title: "Offline Capabilities", desc: "Once loaded, MegaBox works without an internet connection. Truly independent." }
                  ].map(feature => (
                      <div key={feature.title} className="flex gap-6 items-start">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 shrink-0" />
                          <div className="space-y-1">
                              <h4 className="text-sm font-black text-foreground uppercase tracking-wider">{feature.title}</h4>
                              <p className="text-sm text-text-muted font-bold">{feature.desc}</p>
                          </div>
                      </div>
                  ))}
              </div>
          </div>

          <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-[4rem] blur-2xl group-hover:opacity-100 opacity-60 transition-opacity" />
              <div className="relative bg-card border border-card-border p-8 rounded-[4rem] shadow-2xl overflow-hidden aspect-[4/3] flex items-center justify-center">
                  <div className="text-center space-y-4">
                      <div className="flex justify-center -space-x-4 mb-8">
                          {[1,2,3,4].map(i => (
                              <div key={i} className="w-16 h-16 rounded-full border-4 border-card bg-primary animate-bounce" style={{ animationDelay: `${i*100}ms` }} />
                          ))}
                      </div>
                      <p className="text-2xl font-black text-foreground">30+ Global Tools</p>
                      <p className="text-xs text-primary font-black uppercase tracking-widest italic">100% User Owned Data</p>
                  </div>
              </div>
          </div>
      </section>

      {/* Security Callout */}
      <section className="bg-card p-16 md:p-24 rounded-[4rem] border border-card-border text-center space-y-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -mr-48 -mt-48" />
          
          <div className="space-y-4 relative z-10">
              <h2 className="text-4xl md:text-6xl font-black text-foreground tracking-tight">Ready to optimize?</h2>
              <p className="text-lg text-text-muted max-w-2xl mx-auto font-medium">
                  Join creators, developers, and power users who process millions of bytes daily without sacrificing their privacy.
              </p>
          </div>

          <div className="pt-8 relative z-10">
              <Link href="/tools/image/convert" className="inline-flex bg-primary hover:bg-primary-hover text-white px-16 py-7 rounded-[2rem] font-black transition-all hover:scale-105 shadow-2xl shadow-primary/30 text-lg uppercase tracking-[0.2em]">
                 Start Engineering
              </Link>
          </div>
      </section>

      {/* Footer / SEO Keywords */}
      <footer className="pt-20 border-t border-card-border pb-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center md:text-left mb-20">
              <div className="col-span-2 space-y-6">
                  <div className="flex items-center gap-2 font-black text-2xl text-primary tracking-tighter">
                      <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center text-white text-base">M</div>
                      MegaBox
                  </div>
                  <p className="text-sm text-text-muted font-medium max-w-xs leading-relaxed">
                      The professional multimedia engineering toolkit built with the future in mind. Open, secure, and blazing fast.
                  </p>
              </div>
              <div className="space-y-6">
                  <h5 className="text-[10px] font-black uppercase tracking-widest text-foreground">Products</h5>
                  <ul className="space-y-3 text-xs text-text-muted font-bold">
                      <li><Link href="/tools/image/convert" className="hover:text-primary">Image Suite</Link></li>
                      <li><Link href="/tools/audio/convert" className="hover:text-primary">Audio Lab</Link></li>
                      <li><Link href="/tools/video/convert" className="hover:text-primary">Video Hub</Link></li>
                      <li><Link href="/tools/text" className="hover:text-primary">Dev Utilities</Link></li>
                  </ul>
              </div>
              <div className="space-y-6">
                  <h5 className="text-[10px] font-black uppercase tracking-widest text-foreground">Utility</h5>
                  <ul className="space-y-3 text-xs text-text-muted font-bold">
                      <li>Privacy Policy</li>
                      <li>Terms of Service</li>
                      <li>GitHub Open</li>
                      <li>Documentation</li>
                  </ul>
              </div>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10 border-t border-white/5 opacity-40">
              <p className="text-[10px] font-black uppercase tracking-widest">© 2026 MegaBox Engineering</p>
              <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest">
                  <span>Twitter</span>
                  <span>Discord</span>
                  <span>Contact</span>
              </div>
          </div>
      </footer>
    </div>
  );
}
