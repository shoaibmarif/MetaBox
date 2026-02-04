import React from 'react';

// Icons
export const ChevronDown = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>;
export const ImageLossless = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>;
export const AudioWave = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 1v22M17 5v14M22 9v6M7 5v14M2 9v6"/></svg>;
export const VideoFilm = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/></svg>;
export const Box = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>;
export const FileBox = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>;

export type MenuItem = {
  title: string;
  href?: string;
  icon: React.ReactNode;
  children?: { title: string; href: string }[];
};

export const menuItems: MenuItem[] = [
  {
    title: 'Image Tools',
    icon: <ImageLossless />,
    children: [
      { title: 'Compressor', href: '/tools/image/compress' },
      { title: 'Converter', href: '/tools/image/convert' },
      { title: 'Resizer', href: '/tools/image/resize' },
      { title: 'Cropper', href: '/tools/image/crop' },
      { title: 'Aspect Ratio', href: '/tools/image/aspect-ratio' },
      { title: 'Rotate & Flip', href: '/tools/image/transform' },
      { title: 'Filters', href: '/tools/image/filters' },
      { title: 'Bulk Processor', href: '/tools/image/bulk' },
      { title: 'Watermark', href: '/tools/image/watermark' },
      { title: 'EXIF Viewer', href: '/tools/image/exif' },
      { title: 'Image to Base64', href: '/tools/image/base64' },
      { title: 'Color Picker', href: '/tools/image/color-picker' },
      { title: 'Comparison Slider', href: '/tools/image/filters/comparison' },
      { title: 'ICO Generator', href: '/tools/image/ico-generator' },
    ]
  },
  {
    title: 'Audio Tools',
    icon: <AudioWave />,
    children: [
      { title: 'Converter', href: '/tools/audio/convert' },
      { title: 'Compressor', href: '/tools/audio/compress' },
      { title: 'Trimmer', href: '/tools/audio/trim' },
      { title: 'Extract from Video', href: '/tools/audio/extract' },
      { title: 'Merger', href: '/tools/audio/merge' },
      { title: 'Volume & Fades', href: '/tools/audio/adjust' },
      { title: 'Mono ↔ Stereo', href: '/tools/audio/stereo' },
      { title: 'Speed & Pitch', href: '/tools/audio/speed' },
      { title: 'Reverse Audio', href: '/tools/audio/reverse' },
      { title: 'Audio Metadata', href: '/tools/audio/metadata' },
    ]
  },
  {
    title: 'Video Tools',
    icon: <VideoFilm />,
    children: [
      { title: 'Converter', href: '/tools/video/convert' },
      { title: 'Compressor', href: '/tools/video/compress' },
      { title: 'Trimmer', href: '/tools/video/trim' },
      { title: 'Mute & Resize', href: '/tools/video/mute' },
      { title: 'Video to GIF', href: '/tools/video/gif' },
      { title: 'Frame Extractor', href: '/tools/video/frame-extractor' },
      { title: 'Smart Presets', href: '/tools/video/presets' },
      { title: 'Reverse Video', href: '/tools/video/reverse' },
    ]
  },
  {
    title: 'Text & Dev',
    icon: <Box />,
    children: [
      { title: 'Text Utilities', href: '/tools/text' },
    ]
  },
  {
    title: 'File Tools',
    icon: <FileBox />,
    children: [
      { title: 'ZIP Creator', href: '/tools/files/zip' },
      { title: 'Metadata Viewer', href: '/tools/files/metadata' },
    ]
  },
  {
    title: 'General Tools',
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
    children: [
      { title: 'Aspect Ratio Calc', href: '/tools/calculators/aspect-ratio' },
      { title: 'Password Gen', href: '/tools/calculators/password' },
      { title: 'Unit Converter', href: '/tools/calculators/units' },
    ]
  },
];
