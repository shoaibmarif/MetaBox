import React from 'react';

export interface ToolMetadata {
    id: string;
    name: string;
    description: string;
    href: string;
    icon: React.ReactNode;
    category: 'image' | 'pdf' | 'video' | 'audio' | 'utils';
    badge?: string;
}

export const tools: ToolMetadata[] = [
    // --- Image Tools ---
    {
        id: 'image-compressor',
        name: 'Image Compressor',
        description: 'Reduce file size without losing quality. Supports JPEG, PNG, WebP, and more.',
        href: '/tools/image/compress',
        category: 'image',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>
    },
    {
        id: 'image-converter',
        name: 'Image Converter',
        description: 'Convert between formats instantly. PNG, JPG, WebP, AVIF, TIFF, and BMP.',
        href: '/tools/image/convert',
        category: 'image',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="16 3 21 3 21 8" /><line x1="4" y1="20" x2="21" y2="3" /><polyline points="21 16 21 21 16 21" /><line x1="15" y1="15" x2="21" y2="21" /><line x1="4" y1="4" x2="9" y2="9" /></svg>
    },
    {
        id: 'image-editor',
        name: 'Image Editor',
        description: 'Resize, crop, rotate, flip, and apply filters to your images in one place.',
        href: '/tools/image/edit',
        category: 'image',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
    },
    {
        id: 'image-resizer',
        name: 'Image Resizer',
        description: 'Resize images by pixel or percentage. Bulk processing supported.',
        href: '/tools/image/resize',
        category: 'image',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
    },
    {
        id: 'image-cropper',
        name: 'Image Cropper',
        description: 'Crop images to specific aspect ratios or custom dimensions.',
        href: '/tools/image/crop',
        category: 'image',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6.13 1L6 16a2 2 0 0 0 2 2h15" /><path d="M1 6.13L16 6a2 2 0 0 1 2 2v15" /></svg>
    },
    {
        id: 'watermark',
        name: 'Watermark Tool',
        description: 'Protect your work with custom text or image watermarks instantly.',
        href: '/tools/image/watermark',
        category: 'image',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
    },
    {
        id: 'exif-viewer',
        name: 'EXIF Viewer',
        description: 'View and remove hidden metadata from your photos.',
        href: '/tools/image/exif',
        category: 'image',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>
    },
    {
        id: 'base64',
        name: 'Base64 Encoder',
        description: 'Convert images to Base64 strings for direct embedding in HTML/CSS.',
        href: '/tools/image/base64',
        category: 'image',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
    },
    {
        id: 'ico-generator',
        name: 'ICO Generator',
        description: 'Create multi-size favicons (ICO) from any image file.',
        href: '/tools/image/ico-generator',
        category: 'image',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>
    },
    {
        id: 'color-picker',
        name: 'Color Picker',
        description: 'Extract colors from images or generate palettes.',
        href: '/tools/image/color-picker',
        category: 'image',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 19l7-7 3 3-7 7-3-3z" /><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" /><path d="M2 2l7.586 7.586" /><circle cx="11" cy="11" r="2" /></svg>
    },
    {
        id: 'transform',
        name: 'Rotate & Flip',
        description: 'Rotate images 90/180/270 degrees or flip them horizontally/vertically.',
        href: '/tools/image/transform',
        category: 'image',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></svg>
    },
    {
        id: 'aspect-ratio',
        name: 'Aspect Ratio Calculator',
        description: 'Calculate dimensions and aspect ratios for images and video.',
        href: '/tools/image/aspect-ratio',
        category: 'image',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="5" width="20" height="14" rx="2" /><line x1="2" y1="10" x2="22" y2="10" /></svg>
    },
    {
        id: 'image-filters',
        name: 'Image Filters',
        description: 'Apply vintage, grayscale, blur, brightness, contrast, and artistic photo filters.',
        href: '/tools/image/filters',
        category: 'image',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><path d="M12 2a10 10 0 0 0 0 20z" fill="currentColor" opacity="0.3" /></svg>
    },
    {
        id: 'image-border',
        name: 'Add Image Border',
        description: 'Add stylish borders, frames, and padding with custom colors and corner radius.',
        href: '/tools/image/border',
        category: 'image',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2" strokeWidth="2" /><rect x="7" y="7" width="10" height="10" strokeDasharray="2 2" /></svg>
    },
    {
        id: 'image-merger',
        name: 'Image Merger',
        description: 'Combine multiple images vertically, horizontally, or in a photo collage.',
        href: '/tools/image/merger',
        category: 'image',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="8" height="18" rx="1" /><rect x="13" y="3" width="8" height="18" rx="1" /></svg>
    },
    {
        id: 'image-placeholder',
        name: 'Placeholder Generator',
        description: 'Generate custom dummy placeholder images by dimensions, text, and colors.',
        href: '/tools/image/placeholder',
        category: 'image',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2" /><line x1="3" y1="3" x2="21" y2="21" /><line x1="21" y1="3" x2="3" y2="21" /></svg>
    },
    // --- PDF Tools ---
    {
        id: 'pdf-compress',
        name: 'Compress PDF',
        description: 'Reduce PDF file size while maintaining quality.',
        href: '/tools/pdf/compress',
        category: 'pdf',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="12" y1="18" x2="12" y2="12" /><line x1="9" y1="15" x2="15" y2="15" /></svg>
    },
    {
        id: 'pdf-merge',
        name: 'Merge PDF',
        description: 'Combine multiple PDF files into one.',
        href: '/tools/pdf/merge',
        category: 'pdf',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M10 12h4" /><path d="M12 10v4" /></svg>
    },
    {
        id: 'pdf-split',
        name: 'Split PDF',
        description: 'Extract pages or split a PDF file into multiple files.',
        href: '/tools/pdf/split',
        category: 'pdf',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 3v4a1 1 0 0 0 1 1h4" /><path d="M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2z" /><line x1="9" y1="9" x2="9" y2="21" /></svg>
    },
    {
        id: 'pdf-to-image',
        name: 'PDF to JPG/PNG',
        description: 'Convert PDF pages to image files.',
        href: '/tools/pdf/to-image',
        category: 'pdf',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></svg>
    },
    {
        id: 'image-to-pdf',
        name: 'JPG to PDF',
        description: 'Convert images to PDF documents.',
        href: '/tools/pdf/image-to-pdf',
        category: 'pdf',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><path d="M12 18v-6" /><path d="M9 15l3-3 3 3" /></svg>
    },
    {
        id: 'pdf-security',
        name: 'Protect/Unlock PDF',
        description: 'Add or remove passwords from PDF files.',
        href: '/tools/pdf/security',
        category: 'pdf',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
    },
    {
        id: 'pdf-metadata',
        name: 'Edit Metadata',
        description: 'Modify PDF title, author, and other metadata.',
        href: '/tools/pdf/metadata',
        category: 'pdf',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></svg>
    },

    // --- Video Tools ---
    {
        id: 'video-compress',
        name: 'Compress Video',
        description: 'Reduce video file size efficiently.',
        href: '/tools/video/compress',
        category: 'video',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="12" y1="18" x2="12" y2="12" /><line x1="9" y1="15" x2="15" y2="15" /></svg>
    },
    {
        id: 'video-convert',
        name: 'Convert Video',
        description: 'Convert video formats (MP4, WebM, AVI, etc.).',
        href: '/tools/video/convert',
        category: 'video',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></svg>
    },
    {
        id: 'video-trim',
        name: 'Trim Video',
        description: 'Cut out unwanted parts of your video.',
        href: '/tools/video/trim',
        category: 'video',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><line x1="20" y1="4" x2="8.12" y2="15.88" /><line x1="14.47" y1="14.48" x2="20" y2="20" /><line x1="8.12" y1="8.12" x2="12" y2="12" /></svg>
    },
    {
        id: 'video-crop',
        name: 'Crop Video',
        description: 'Crop video dimensions to remove borders or change aspect ratio.',
        href: '/tools/video/crop',
        category: 'video',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6.13 1L6 16a2 2 0 0 0 2 2h15" /><path d="M1 6.13L16 6a2 2 0 0 1 2 2v15" /></svg>
    },
    {
        id: 'video-rotate',
        name: 'Rotate Video',
        description: 'Rotate or flip your video.',
        href: '/tools/video/rotate',
        category: 'video',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></svg>
    },
    {
        id: 'video-speed',
        name: 'Video Speed',
        description: 'Change video playback speed.',
        href: '/tools/video/speed',
        category: 'video',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
    },
    {
        id: 'video-to-audio',
        name: 'Video to Audio',
        description: 'Extract audio from video files.',
        href: '/tools/video/to-audio',
        category: 'video',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></svg>
    },
    {
        id: 'video-to-gif',
        name: 'Video to GIF',
        description: 'Convert video clips to animated GIFs.',
        href: '/tools/video/to-gif',
        category: 'video',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><path d="M12 8v8" /><path d="M16 8v8" /></svg>
    },
    {
        id: 'video-audio-manager',
        name: 'Video Audio Manager',
        description: 'Remove or replace audio in video.',
        href: '/tools/video/audio-manager',
        category: 'video',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" y1="19" x2="12" y2="23" /><line x1="8" y1="23" x2="16" y2="23" /></svg>
    },

    // --- Audio Tools ---
    {
        id: 'audio-compress',
        name: 'Compress Audio',
        description: 'Reduce audio file size.',
        href: '/tools/audio/compress',
        category: 'audio',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></svg>
    },
    {
        id: 'audio-convert',
        name: 'Convert Audio',
        description: 'Convert between audio formats (MP3, WAV, AAC, etc.).',
        href: '/tools/audio/convert',
        category: 'audio',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17.5 19c0-1.7-1.3-3-3-3s-3 1.3-3 3 1.3 3 3 3 3-1.3 3-3z" /><path d="M3 19c0-1.7 1.3-3 3-3s3 1.3 3 3-1.3 3-3 3-3-1.3-3-3z" /><path d="M13 5v14" /><path d="M21 5v14" /></svg>
    },
    {
        id: 'audio-trim',
        name: 'Trim Audio',
        description: 'Cut and trim audio files.',
        href: '/tools/audio/trim',
        category: 'audio',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><line x1="20" y1="4" x2="8.12" y2="15.88" /><line x1="14.47" y1="14.48" x2="20" y2="20" /><line x1="8.12" y1="8.12" x2="12" y2="12" /></svg>
    },
    {
        id: 'audio-merger',
        name: 'Merge Audio',
        description: 'Combine multiple audio files into one.',
        href: '/tools/audio/merger',
        category: 'audio',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 5v14M5 12h14" /></svg>
    },
    {
        id: 'audio-volume',
        name: 'Volume & Channels',
        description: 'Adjust volume and manage audio channels.',
        href: '/tools/audio/volume',
        category: 'audio',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" /></svg>
    },
    {
        id: 'audio-speed',
        name: 'Speed & Pitch',
        description: 'Change audio speed and pitch.',
        href: '/tools/audio/speed',
        category: 'audio',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
    },
    {
        id: 'audio-recorder',
        name: 'Audio Recorder',
        description: 'Record audio from your microphone.',
        href: '/tools/audio/recorder',
        category: 'audio',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" y1="19" x2="12" y2="23" /><line x1="8" y1="23" x2="16" y2="23" /></svg>
    },
    {
        id: 'audio-effects',
        name: 'Audio Effects',
        description: 'Add fade in, fade out, echo, and more.',
        href: '/tools/audio/effects',
        category: 'audio',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 12h20M2 12l2-2m-2 2l2 2m16-2l-2-2m2 2l-2 2" /></svg>
    },
    {
        id: 'audio-ringtone',
        name: 'Ringtone Maker',
        description: 'Create custom ringtones for your phone.',
        href: '/tools/audio/ringtone',
        category: 'audio',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 8a6 6 0 0 0-6-6 6 6 0 0 0-6 6c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></svg>
    },
    {
        id: 'audio-visualizer',
        name: 'Audio Visualizer',
        description: 'Create video visualizations from audio.',
        href: '/tools/audio/visualizer',
        category: 'audio',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="4" y="2" width="16" height="20" rx="2" ry="2" /><circle cx="12" cy="14" r="4" /><line x1="12" y1="6" x2="12.01" y2="6" /></svg>
    },
    {
        id: 'audio-noise-remover',
        name: 'Noise Remover',
        description: 'Remove background noise (Experimental).',
        href: '/tools/audio/noise-remover',
        category: 'audio',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" /><line x1="1" y1="1" x2="23" y2="23" /></svg>
    },
    {
        id: 'audio-vocal-remover',
        name: 'Vocal Remover',
        description: 'Remove vocals from songs (Experimental).',
        href: '/tools/audio/vocal-remover',
        category: 'audio',
        icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /></svg>
    },
];

export const getToolsByCategory = (category: ToolMetadata['category']) => tools.filter(t => t.category === category);
