import { Metadata } from 'next';

export const SITE_URL = 'https://megabox.tools';
export const SITE_NAME = 'MegaBox';

export interface ToolSEOData {
  id: string;
  name: string;
  category: 'image' | 'pdf' | 'video' | 'audio';
  categoryName: string;
  categoryHref: string;
  href: string;
  title: string;
  description: string;
  keywords: string[];
  features: string[];
  howToUse: string[];
  supportedFormats: string[];
  faqs: { question: string; answer: string }[];
  relatedTools: string[];
}

export interface CategorySEOData {
  category: 'image' | 'pdf' | 'video' | 'audio';
  name: string;
  title: string;
  description: string;
  keywords: string[];
  href: string;
  overview: string;
}

export const categorySEO: Record<string, CategorySEOData> = {
  image: {
    category: 'image',
    name: 'Image Tools',
    title: 'Free Online Image Tools - Compress, Convert, Resize & Edit | MegaBox',
    description: 'Explore 16+ browser-based image utilities. Compress JPG and PNG, convert to WebP or AVIF, crop, resize, inspect EXIF, add borders, and generate favicons securely.',
    keywords: ['image tools', 'online image editor', 'compress image', 'convert image', 'resize photo', 'crop image online', 'free image utilities', 'browser image processor'],
    href: '/tools/image',
    overview: 'MegaBox Image Tools provides an all-in-one suite of image optimization, conversion, and editing utilities. Powered by HTML5 Canvas and WebAssembly, all computations happen directly inside your browser so your photos never leave your device.',
  },
  pdf: {
    category: 'pdf',
    name: 'PDF Tools',
    title: 'Free Online PDF Tools - Compress, Merge, Split & Convert | MegaBox',
    description: 'Complete client-side PDF toolset. Compress PDF documents, merge multiple files, split pages, convert PDF to images, extract text, and edit metadata with complete privacy.',
    keywords: ['pdf tools', 'compress pdf online', 'merge pdf free', 'split pdf pages', 'pdf to image', 'image to pdf converter', 'pdf security', 'client side pdf editor'],
    href: '/tools/pdf',
    overview: 'MegaBox PDF Tools gives you complete control over your PDF documents without risking confidential information. Merge, split, compress, and convert PDF files locally with zero server uploads.',
  },
  video: {
    category: 'video',
    name: 'Video Tools',
    title: 'Free Online Video Tools - Compress, Convert, Trim & Edit | MegaBox',
    description: 'High-performance video utilities running locally in your browser. Compress MP4/WebM, convert video formats, trim clips, mute audio, change playback speed, and create GIFs.',
    keywords: ['video tools', 'compress video online', 'video converter', 'trim video free', 'video to gif', 'video to audio converter', 'rotate video', 'ffmpeg wasm'],
    href: '/tools/video',
    overview: 'MegaBox Video Tools uses WebAssembly-powered FFmpeg to bring desktop-grade video processing straight to your web browser. Edit, convert, and compress large video files without bandwidth delays or privacy risks.',
  },
  audio: {
    category: 'audio',
    name: 'Audio Tools',
    title: 'Free Online Audio Tools - Compress, Convert, Trim & Record | MegaBox',
    description: 'Suite of browser audio utilities. Compress MP3, convert between WAV, AAC, and FLAC, cut tracks, adjust volume, change pitch, record voice, and generate custom ringtones.',
    keywords: ['audio tools', 'compress audio', 'audio converter', 'trim audio online', 'ringtone maker', 'audio recorder', 'volume booster', 'audio visualizer'],
    href: '/tools/audio',
    overview: 'MegaBox Audio Tools offers powerful, instant sound editing capabilities. Slice clips, boost volume, convert between high-fidelity formats, and record voice notes with 100% private, client-side execution.',
  },
};

export const toolsSEO: Record<string, ToolSEOData> = {
  // ── Image Tools ───────────────────────────────────────────
  'image-compressor': {
    id: 'image-compressor',
    name: 'Image Compressor',
    category: 'image',
    categoryName: 'Image Tools',
    categoryHref: '/tools/image',
    href: '/tools/image/compress',
    title: 'Free Image Compressor Online - Compress JPG, PNG, WebP | MegaBox',
    description: 'Compress JPG, PNG, WebP, and AVIF images online for free without losing quality. 100% private in-browser compression with zero server uploads.',
    keywords: ['image compressor', 'compress jpg online', 'compress png without quality loss', 'reduce image file size', 'bulk photo compression', 'webp compressor'],
    features: ['Up to 90% size reduction with visual fidelity', 'Multi-format batch processing', 'Real-time side-by-side comparison', 'Zero file uploads – 100% browser-based'],
    howToUse: ['Drag and drop your images into the upload area', 'Adjust the compression slider to set your desired quality', 'Preview the original vs compressed image in real time', 'Click Download to save individual files or a ZIP archive'],
    supportedFormats: ['JPEG / JPG', 'PNG', 'WebP', 'AVIF', 'BMP', 'TIFF'],
    faqs: [
      { question: 'Will compressing my images reduce their visual quality?', answer: 'Our intelligent compression algorithms remove redundant metadata and optimize pixel data to ensure dramatic file size reduction while keeping visual degradation virtually invisible.' },
      { question: 'Are my photos uploaded to external servers?', answer: 'No. MegaBox runs 100% on your device using client-side JavaScript and WebAssembly. Your photos never leave your computer.' },
      { question: 'Is there a limit on how many images I can compress?', answer: 'There is no artificial limit. You can compress batches of dozens or hundreds of images simultaneously as your hardware allows.' }
    ],
    relatedTools: ['image-converter', 'image-resizer', 'image-cropper', 'watermark']
  },
  'image-converter': {
    id: 'image-converter',
    name: 'Image Converter',
    category: 'image',
    categoryName: 'Image Tools',
    categoryHref: '/tools/image',
    href: '/tools/image/convert',
    title: 'Free Image Converter Online - Convert JPG, PNG, WebP, AVIF | MegaBox',
    description: 'Convert images between JPG, PNG, WebP, AVIF, TIFF, and BMP instantly in your browser. Fast, batch image format conversion with complete privacy.',
    keywords: ['image converter', 'convert jpg to png', 'convert png to webp', 'avif converter', 'online photo converter', 'batch image conversion'],
    features: ['Convert between 8+ popular image formats', 'High-speed batch conversion', 'Adjustable output quality per format', 'No server uploads – 100% private'],
    howToUse: ['Select or drop images to convert', 'Choose your target format (PNG, JPG, WebP, AVIF, etc.)', 'Click Convert All to process the batch', 'Download your converted images instantly'],
    supportedFormats: ['JPG / JPEG', 'PNG', 'WebP', 'AVIF', 'TIFF', 'BMP', 'ICO', 'GIF'],
    faqs: [
      { question: 'Which format is best for website performance?', answer: 'Modern formats like WebP and AVIF offer 30% to 50% better compression than traditional JPEG and PNG with superior transparency and color accuracy.' },
      { question: 'Can I convert transparent PNGs to other formats?', answer: 'Yes. Converting to WebP or AVIF preserves transparency, while converting to JPG allows you to select a background fill color.' },
      { question: 'How many images can I convert at once?', answer: 'You can convert multiple files in a single batch. All processing happens smoothly in parallel via Web Workers.' }
    ],
    relatedTools: ['image-compressor', 'base64', 'ico-generator', 'image-resizer']
  },
  'image-resizer': {
    id: 'image-resizer',
    name: 'Image Resizer',
    category: 'image',
    categoryName: 'Image Tools',
    categoryHref: '/tools/image',
    href: '/tools/image/resize',
    title: 'Free Image Resizer Online - Change Photo Dimensions | MegaBox',
    description: 'Resize images by pixel dimensions or percentage online for free. Maintain aspect ratio, batch resize photos, and download optimized images instantly.',
    keywords: ['image resizer', 'resize photo online', 'change image dimensions', 'bulk image resizer', 'resize pictures for web', 'pixel resizer'],
    features: ['Resize by exact pixels or scaling percentage', 'Lock aspect ratio to prevent distortion', 'Batch resize multiple images at once', 'High-quality bicubic interpolation'],
    howToUse: ['Upload your image files', 'Specify target width, height, or scaling percentage', 'Toggle aspect ratio lock to preserve proportions', 'Download the resized images'],
    supportedFormats: ['JPG', 'PNG', 'WebP', 'AVIF', 'GIF', 'BMP'],
    faqs: [
      { question: 'Does resizing images lower their quality?', answer: 'Downscaling images does not reduce quality. Upscaling beyond original dimensions can cause pixelation, but our bicubic algorithm minimizes artifacts.' },
      { question: 'Can I resize multiple photos to the same dimensions?', answer: 'Yes. Batch mode lets you apply consistent width, height, or percentage scaling across all selected files.' }
    ],
    relatedTools: ['image-cropper', 'aspect-ratio', 'image-compressor', 'transform']
  },
  'image-cropper': {
    id: 'image-cropper',
    name: 'Image Cropper',
    category: 'image',
    categoryName: 'Image Tools',
    categoryHref: '/tools/image',
    href: '/tools/image/crop',
    title: 'Free Image Cropper Online - Crop Photos to Exact Dimensions | MegaBox',
    description: 'Crop images online to custom dimensions or standard aspect ratios like 16:9, 1:1, 4:3, and 9:16. Fast, responsive, and completely private.',
    keywords: ['image cropper', 'crop photos online', 'crop image 1:1', 'social media photo crop', 'cut image online', 'aspect ratio crop'],
    features: ['Preset aspect ratios for Instagram, YouTube, and Facebook', 'Freeform crop selection with pixel precision', 'Interactive zoom, pan, and rotation', 'Instant high-resolution crop export'],
    howToUse: ['Upload an image to crop', 'Select a preset ratio (1:1, 16:9, 4:3) or choose freeform', 'Drag the crop handles to frame your subject', 'Click Crop & Download to save'],
    supportedFormats: ['JPG', 'PNG', 'WebP', 'AVIF', 'BMP'],
    faqs: [
      { question: 'Can I crop images for specific social media sizes?', answer: 'Yes, preset ratios like 1:1 (square profile), 16:9 (YouTube banner), and 9:16 (Stories/Reels) are available with one click.' },
      { question: 'Is my original image modified or overwritten?', answer: 'No. The cropped output is generated as a new file in your browser; your original file stays safe and unchanged.' }
    ],
    relatedTools: ['image-resizer', 'aspect-ratio', 'image-editor', 'transform']
  },
  'image-editor': {
    id: 'image-editor',
    name: 'Image Editor',
    category: 'image',
    categoryName: 'Image Tools',
    categoryHref: '/tools/image',
    href: '/tools/image/edit',
    title: 'Free Online Image Editor - Resize, Crop, Filter & Rotate | MegaBox',
    description: 'All-in-one browser image editor. Crop, resize, flip, rotate, adjust colors, and apply filters to your images directly in your browser with zero server uploads.',
    keywords: ['image editor', 'photo editor online', 'free photo editor', 'edit pictures online', 'browser photo manipulation', 'client side editor'],
    features: ['Comprehensive editing tools in one unified tabbed UI', 'Filters: grayscale, sepia, invert, blur, brightness', 'Geometric transforms: 90° rotation, horizontal & vertical flip', 'Instant download in multiple formats'],
    howToUse: ['Upload your image into the editor', 'Switch between Resize, Crop, Rotate, and Filter tabs', 'Fine-tune your adjustments with real-time preview', 'Save your edited creation instantly'],
    supportedFormats: ['JPG', 'PNG', 'WebP', 'AVIF', 'BMP'],
    faqs: [
      { question: 'Is this photo editor completely free?', answer: 'Yes, MegaBox Image Editor is 100% free with no watermarks, subscriptions, or hidden limits.' },
      { question: 'Can I undo changes while editing?', answer: 'Yes, you can reset or adjust sliders and tabs at any point before exporting.' }
    ],
    relatedTools: ['image-filters', 'image-cropper', 'image-resizer', 'watermark']
  },
  'watermark': {
    id: 'watermark',
    name: 'Watermark Tool',
    category: 'image',
    categoryName: 'Image Tools',
    categoryHref: '/tools/image',
    href: '/tools/image/watermark',
    title: 'Free Image Watermark Tool - Add Text & Logo Watermarks | MegaBox',
    description: 'Protect your photos with custom text or logo watermarks online. Adjust opacity, position, font size, and rotation with real-time preview.',
    keywords: ['watermark tool', 'add watermark to image', 'watermark photos free', 'protect photos online', 'text watermark on photo', 'logo watermark'],
    features: ['Support for both text watermarks and graphic logos', 'Precise 9-point grid placement or custom positioning', 'Adjustable opacity, rotation, font color, and size', 'Tiled repeating watermark option for maximum protection'],
    howToUse: ['Upload the base photo you want to protect', 'Choose Text or Logo watermark type', 'Configure opacity, position, size, and rotation', 'Download your watermarked photo'],
    supportedFormats: ['JPG', 'PNG', 'WebP', 'AVIF'],
    faqs: [
      { question: 'Can I add a transparent PNG logo as a watermark?', answer: 'Yes, you can upload any transparent PNG logo and blend it onto your image with customized opacity and scale.' },
      { question: 'Can watermarks be batch-applied to multiple photos?', answer: 'Yes, you can apply identical watermark styling across batches of pictures for consistent branding.' }
    ],
    relatedTools: ['image-editor', 'image-compressor', 'image-border', 'exif-viewer']
  },
  'exif-viewer': {
    id: 'exif-viewer',
    name: 'EXIF Viewer & Remover',
    category: 'image',
    categoryName: 'Image Tools',
    categoryHref: '/tools/image',
    href: '/tools/image/exif',
    title: 'Free EXIF Viewer & Metadata Remover Online | MegaBox',
    description: 'Inspect camera settings, GPS location, timestamp, and copyright data from photos, or strip all metadata completely to protect your privacy.',
    keywords: ['exif viewer', 'remove exif data', 'strip photo metadata', 'view photo gps data', 'camera settings viewer', 'privacy metadata remover'],
    features: ['View comprehensive camera, lens, exposure, and ISO details', 'Detect embedded GPS coordinates and location data', 'One-click metadata stripping for privacy', 'Retain full image pixel quality without re-compression'],
    howToUse: ['Upload a photo containing EXIF data', 'Inspect the detailed camera and metadata breakdown', 'Click Remove Metadata to strip all identifying data', 'Download the clean, privacy-safe image'],
    supportedFormats: ['JPEG / JPG', 'TIFF', 'PNG', 'WebP'],
    faqs: [
      { question: 'What is EXIF metadata?', answer: 'EXIF metadata is information stored inside image files by cameras and smartphones, including GPS coordinates, camera model, lens settings, and creation dates.' },
      { question: 'Why should I remove EXIF data before sharing photos?', answer: 'Removing EXIF metadata protects your privacy by preventing strangers from seeing exactly where and when your photos were taken.' }
    ],
    relatedTools: ['image-compressor', 'watermark', 'image-converter', 'pdf-metadata']
  },
  'base64': {
    id: 'base64',
    name: 'Base64 Encoder',
    category: 'image',
    categoryName: 'Image Tools',
    categoryHref: '/tools/image',
    href: '/tools/image/base64',
    title: 'Free Image to Base64 Converter Online | MegaBox',
    description: 'Convert images to Base64 data URI strings for embedding in HTML, CSS, or JSON. Copy code snippets with one click or convert Base64 back to image.',
    keywords: ['image to base64', 'base64 converter', 'data uri generator', 'embed image in css', 'convert base64 to image', 'data image string'],
    features: ['Generate standard Base64, HTML <img>, and CSS background snippets', 'One-click clipboard copy', 'Bidirectional: convert Base64 strings back to downloadable image files', 'Live preview of rendered output'],
    howToUse: ['Drag and drop an image file or paste a Base64 string', 'View the encoded string and snippet formats', 'Click Copy to save the snippet to your clipboard'],
    supportedFormats: ['PNG', 'JPG', 'SVG', 'WebP', 'GIF', 'ICO'],
    faqs: [
      { question: 'When should I use Base64 images?', answer: 'Base64 images are ideal for small icons, critical above-the-fold assets, and email templates where eliminating an extra HTTP request boosts speed.' },
      { question: 'Does Base64 increase file size?', answer: 'Yes, Base64 encoding increases data size by roughly 33%, so it is best reserved for small icons and SVGs.' }
    ],
    relatedTools: ['ico-generator', 'image-converter', 'image-placeholder', 'color-picker']
  },
  'ico-generator': {
    id: 'ico-generator',
    name: 'ICO Generator',
    category: 'image',
    categoryName: 'Image Tools',
    categoryHref: '/tools/image',
    href: '/tools/image/ico-generator',
    title: 'Free Favicon & ICO Generator Online | MegaBox',
    description: 'Convert any image into multi-resolution favicon.ico files (16x16, 32x32, 48x48, 64x64). Ready for website deployment with complete privacy.',
    keywords: ['ico generator', 'favicon generator', 'convert png to ico', 'create favicon online', 'multi size ico', 'website icon creator'],
    features: ['Generates multi-layer standard ICO files', 'Produces 16x16, 32x32, 48x48, and 64x64 embedded sizes', 'Retains transparency from PNG and WebP sources', 'Download individual icons or complete web favicon package'],
    howToUse: ['Upload a square logo or image (preferably 512x512 PNG)', 'Select the desired icon sizes to include', 'Click Generate ICO to build the file', 'Download your favicon.ico ready for website use'],
    supportedFormats: ['PNG', 'JPG', 'WebP', 'SVG'],
    faqs: [
      { question: 'What image format works best for creating a favicon?', answer: 'A high-resolution square PNG (e.g., 512x512) with transparency produces the sharpest favicons across all browser tabs and mobile devices.' },
      { question: 'How do I add the generated favicon to my website?', answer: 'Place favicon.ico in your website root and add <link rel="icon" href="/favicon.ico" sizes="any"> to your HTML <head>.' }
    ],
    relatedTools: ['image-resizer', 'base64', 'image-converter', 'image-cropper']
  },
  'color-picker': {
    id: 'color-picker',
    name: 'Color Picker & Palette Generator',
    category: 'image',
    categoryName: 'Image Tools',
    categoryHref: '/tools/image',
    href: '/tools/image/color-picker',
    title: 'Free Image Color Picker & Palette Generator Online | MegaBox',
    description: 'Extract dominant color palettes and pick exact hex, RGB, and HSL colors from any photo. Copy color codes with one click in your browser.',
    keywords: ['color picker', 'extract colors from image', 'palette generator from photo', 'hex color picker', 'rgb color extractor', 'dominant colors'],
    features: ['Interactive magnifier eye-dropper tool', 'Automatic dominant color palette extraction', 'Copy HEX, RGB, HSL, and CSS color codes', 'Export complete palette swatches'],
    howToUse: ['Upload an image to sample colors from', 'Hover and click anywhere to pick an exact pixel color', 'Inspect the automatically extracted dominant palette', 'Click any color swatch to copy its code'],
    supportedFormats: ['JPG', 'PNG', 'WebP', 'AVIF', 'GIF'],
    faqs: [
      { question: 'Can I copy colors in different formats like HEX, RGB, and HSL?', answer: 'Yes, clicking any extracted swatch allows you to copy its value in HEX (#RRGGBB), RGB (rgb(r,g,b)), or HSL format.' }
    ],
    relatedTools: ['image-placeholder', 'image-filters', 'base64', 'image-border']
  },
  'transform': {
    id: 'transform',
    name: 'Rotate & Flip Image',
    category: 'image',
    categoryName: 'Image Tools',
    categoryHref: '/tools/image',
    href: '/tools/image/transform',
    title: 'Free Rotate & Flip Image Online - 90°, 180°, Mirror | MegaBox',
    description: 'Rotate images 90, 180, or 270 degrees clockwise or counterclockwise, and flip horizontally or vertically. Instant, lossless browser manipulation.',
    keywords: ['rotate image online', 'flip image horizontally', 'mirror image online', 'rotate photo 90 degrees', 'flip photo vertically', 'image orientation'],
    features: ['Quick 90°, 180°, and 270° rotation buttons', 'Horizontal mirror and vertical flip transforms', 'Custom arbitrary angle rotation', 'Lossless quality output'],
    howToUse: ['Upload the image you need to rotate or flip', 'Click rotate or flip buttons to achieve the desired orientation', 'Preview the result in real time', 'Download the oriented image'],
    supportedFormats: ['JPG', 'PNG', 'WebP', 'AVIF', 'BMP'],
    faqs: [
      { question: 'Why are some phone photos rotated sideways when uploaded?', answer: 'Smartphones often store orientation in EXIF tags instead of physically rotating pixels. Our tool permanently rotates the pixels so the photo displays correctly everywhere.' }
    ],
    relatedTools: ['image-cropper', 'image-resizer', 'image-editor', 'aspect-ratio']
  },
  'aspect-ratio': {
    id: 'aspect-ratio',
    name: 'Aspect Ratio Calculator',
    category: 'image',
    categoryName: 'Image Tools',
    categoryHref: '/tools/image',
    href: '/tools/image/aspect-ratio',
    title: 'Free Aspect Ratio Calculator Online - Image & Video | MegaBox',
    description: 'Calculate image and video aspect ratios (16:9, 4:3, 1:1, 21:9), find proportional dimensions, and resize without distortion online.',
    keywords: ['aspect ratio calculator', '16:9 ratio calculator', 'image dimension calculator', 'video aspect ratio', 'calculate proportional width height', 'scale dimensions'],
    features: ['Instant proportional width and height calculation', 'Standard presets: 16:9, 4:3, 1:1, 3:2, 21:9, 9:16', 'Upload image to detect native aspect ratio automatically', 'Copy calculated CSS aspect-ratio properties'],
    howToUse: ['Enter original width and height or upload a media file', 'Change one dimension to calculate the matching value', 'Copy the exact dimensions or CSS snippet'],
    supportedFormats: ['Any dimensions / JPG / PNG / WebP / MP4'],
    faqs: [
      { question: 'What is the standard aspect ratio for widescreen displays and YouTube?', answer: '16:9 (1920x1080, 2560x1440, 3840x2160) is the universal standard for widescreen monitors, televisions, and YouTube videos.' }
    ],
    relatedTools: ['image-resizer', 'image-cropper', 'video-crop', 'video-compress']
  },
  'image-filters': {
    id: 'image-filters',
    name: 'Image Filters',
    category: 'image',
    categoryName: 'Image Tools',
    categoryHref: '/tools/image',
    href: '/tools/image/filters',
    title: 'Free Image Filters Online - Grayscale, Vintage, Blur | MegaBox',
    description: 'Apply artistic filters, grayscale, sepia, vintage effects, brightness, contrast, and blur to photos online. 100% client-side with real-time preview.',
    keywords: ['image filters online', 'photo filter effects', 'black and white photo converter', 'sepia filter online', 'blur image online', 'photo contrast adjustment'],
    features: ['10+ artistic presets including Vintage, Noir, Warm, and Cold', 'Fine-grain sliders for brightness, contrast, saturation, and hue', 'Gaussian blur and sharpening filters', 'Interactive comparison slider with original image'],
    howToUse: ['Upload your image into the filter workspace', 'Click a filter preset or adjust individual color sliders', 'Slide the comparison bar to inspect before vs after', 'Download the filtered image'],
    supportedFormats: ['JPG', 'PNG', 'WebP', 'AVIF'],
    faqs: [
      { question: 'Are these filters applied destructively?', answer: 'No, all filters are rendered to a canvas overlay in your browser and your original file remains untouched.' }
    ],
    relatedTools: ['image-editor', 'color-picker', 'image-compressor', 'image-border']
  },
  'image-border': {
    id: 'image-border',
    name: 'Add Image Border',
    category: 'image',
    categoryName: 'Image Tools',
    categoryHref: '/tools/image',
    href: '/tools/image/border',
    title: 'Free Add Border to Image Online - Frames, Padding & Radius | MegaBox',
    description: 'Add stylish borders, photo frames, colored padding, and rounded corners to images online. Fast, customizable, and 100% private in your browser.',
    keywords: ['add border to image', 'photo frame online', 'image padding generator', 'rounded corner photos', 'border creator for pictures', 'white border photo'],
    features: ['Custom border thickness and colored padding', 'Corner radius controls for rounded image edges', 'Solid, dashed, and dual-tone frame styles', 'Batch border application for galleries and listings'],
    howToUse: ['Upload one or more photos', 'Set border width, color, and corner radius', 'Preview the framed result in real time', 'Download the framed images individually or in a ZIP'],
    supportedFormats: ['JPG', 'PNG', 'WebP', 'AVIF'],
    faqs: [
      { question: 'Can I add a white border for Instagram photos?', answer: 'Yes, setting a white border with customized padding creates the classic polaroid or Instagram square border look without cropping your image.' }
    ],
    relatedTools: ['image-editor', 'watermark', 'image-cropper', 'image-resizer']
  },
  'image-merger': {
    id: 'image-merger',
    name: 'Image Merger',
    category: 'image',
    categoryName: 'Image Tools',
    categoryHref: '/tools/image',
    href: '/tools/image/merger',
    title: 'Free Image Merger Online - Combine & Stitch Photos | MegaBox',
    description: 'Combine multiple images vertically, horizontally, or in a photo collage online for free. Adjust spacing, alignment, and background colors.',
    keywords: ['merge images online', 'stitch photos horizontally', 'combine photos vertically', 'photo collage maker', 'join two pictures together', 'image stitcher'],
    features: ['Vertical and horizontal layout stitching', 'Customizable spacing, margins, and background colors', 'Automatic alignment and dimension normalization', 'High-resolution composite image output'],
    howToUse: ['Upload two or more images to combine', 'Select vertical, horizontal, or grid layout orientation', 'Adjust spacing and border background color', 'Download the stitched composite image'],
    supportedFormats: ['JPG', 'PNG', 'WebP', 'AVIF'],
    faqs: [
      { question: 'Can I combine images with different dimensions?', answer: 'Yes, our tool automatically aligns and scales images proportionally or pads them to create a clean, uniform output.' }
    ],
    relatedTools: ['image-editor', 'image-resizer', 'pdf-merge', 'image-to-pdf']
  },
  'image-placeholder': {
    id: 'image-placeholder',
    name: 'Placeholder Image Generator',
    category: 'image',
    categoryName: 'Image Tools',
    categoryHref: '/tools/image',
    href: '/tools/image/placeholder',
    title: 'Free Placeholder Image Generator Online - Dummy Images | MegaBox',
    description: 'Generate custom placeholder dummy images by exact dimensions, text, and background colors for mockups, prototypes, and web development.',
    keywords: ['placeholder image generator', 'dummy image creator', 'mockup image generator', 'placeholder dimensions', 'fake photo for website', 'dummy pic'],
    features: ['Generate dummy images to any custom pixel width and height', 'Customizable background colors, text labels, and font sizes', 'Instant download in PNG or SVG formats', 'Copy direct Data URI for immediate code insertion'],
    howToUse: ['Enter desired width and height (e.g. 800x600)', 'Type custom placeholder text or leave as default dimensions', 'Select background and text colors', 'Download the image or copy its Base64 code'],
    supportedFormats: ['PNG', 'SVG', 'WebP', 'JPG'],
    faqs: [
      { question: 'Can I use these placeholder images in commercial projects?', answer: 'Yes, all generated placeholder images are completely free and royalty-free for both personal and commercial web development.' }
    ],
    relatedTools: ['base64', 'aspect-ratio', 'color-picker', 'ico-generator']
  },

  // ── PDF Tools ───────────────────────────────────────────
  'pdf-compress': {
    id: 'pdf-compress',
    name: 'Compress PDF',
    category: 'pdf',
    categoryName: 'PDF Tools',
    categoryHref: '/tools/pdf',
    href: '/tools/pdf/compress',
    title: 'Free PDF Compressor Online - Reduce PDF File Size | MegaBox',
    description: 'Compress PDF files online for free while maintaining document quality. 100% private in-browser compression with zero server uploads.',
    keywords: ['compress pdf', 'reduce pdf size online', 'free pdf compressor', 'shrink pdf file', 'optimize pdf for email', 'compress pdf without losing quality'],
    features: ['Significant file size reduction for email and web uploading', 'Adjustable compression quality profiles', 'Preserves document layout, fonts, and vector text', 'Zero server uploads – confidential documents stay private'],
    howToUse: ['Select or drag & drop your PDF file', 'Select your preferred compression level', 'Click Compress to process directly in your browser', 'Download your optimized, smaller PDF file'],
    supportedFormats: ['PDF (.pdf)'],
    faqs: [
      { question: 'Will compressing my PDF make the text blurry?', answer: 'No. Vector text and document fonts remain crisp; compression targets redundant data streams and embedded bitmap images.' },
      { question: 'Is it safe to compress confidential legal or financial PDFs?', answer: 'Yes! Unlike other online tools, MegaBox processes your PDF entirely within your browser memory. Nothing is transmitted over the internet.' }
    ],
    relatedTools: ['pdf-merge', 'pdf-split', 'pdf-security', 'image-to-pdf']
  },
  'pdf-merge': {
    id: 'pdf-merge',
    name: 'Merge PDF',
    category: 'pdf',
    categoryName: 'PDF Tools',
    categoryHref: '/tools/pdf',
    href: '/tools/pdf/merge',
    title: 'Free PDF Merger Online - Combine Multiple PDFs | MegaBox',
    description: 'Combine multiple PDF files into a single document online for free. Drag and drop to reorder pages and merge securely in your browser.',
    keywords: ['merge pdf', 'combine pdf files online', 'join pdf documents', 'merge pdf free', 'reorder and combine pdf', 'pdf combiner'],
    features: ['Combine unlimited PDF documents into one', 'Intuitive drag-and-drop page reordering', 'Retains original formatting, bookmarks, and links', 'Processed locally without uploading sensitive files'],
    howToUse: ['Upload two or more PDF files', 'Rearrange the document order by dragging cards', 'Click Merge PDFs to combine them into one', 'Download your consolidated PDF document'],
    supportedFormats: ['PDF (.pdf)'],
    faqs: [
      { question: 'Is there a limit on how many PDF files I can merge?', answer: 'There is no artificial limit. You can merge as many documents as your device memory comfortably supports.' }
    ],
    relatedTools: ['pdf-split', 'pdf-compress', 'pdf-security', 'image-to-pdf']
  },
  'pdf-split': {
    id: 'pdf-split',
    name: 'Split PDF',
    category: 'pdf',
    categoryName: 'PDF Tools',
    categoryHref: '/tools/pdf',
    href: '/tools/pdf/split',
    title: 'Free PDF Splitter Online - Extract Pages from PDF | MegaBox',
    description: 'Split PDF files into individual pages or extract specific page ranges online. Fast, secure, and 100% private client-side processing.',
    keywords: ['split pdf', 'extract pdf pages', 'separate pdf pages', 'split pdf online free', 'cut pdf pages', 'extract pages from pdf'],
    features: ['Extract custom page ranges (e.g. 1-5, 8, 11-14)', 'Separate every page into its own individual PDF', 'Interactive page thumbnail preview', '100% local processing with zero server uploads'],
    howToUse: ['Upload the PDF document you want to split', 'Specify the page range or select individual pages', 'Click Split PDF to generate the new documents', 'Download the extracted PDF files'],
    supportedFormats: ['PDF (.pdf)'],
    faqs: [
      { question: 'Can I extract non-consecutive pages?', answer: 'Yes, you can enter comma-separated ranges like 1-3, 5, 8-10 to extract only the specific pages you need.' }
    ],
    relatedTools: ['pdf-merge', 'pdf-compress', 'pdf-to-image', 'pdf-metadata']
  },
  'pdf-to-image': {
    id: 'pdf-to-image',
    name: 'PDF to Image Converter',
    category: 'pdf',
    categoryName: 'PDF Tools',
    categoryHref: '/tools/pdf',
    href: '/tools/pdf/to-image',
    title: 'Free PDF to Image Converter - Convert PDF to JPG & PNG | MegaBox',
    description: 'Convert PDF pages into high-resolution JPG or PNG images online for free. Extract individual pages or entire documents with zero server uploads.',
    keywords: ['pdf to image', 'convert pdf to jpg', 'pdf to png online', 'extract images from pdf', 'save pdf as picture', 'high resolution pdf to image'],
    features: ['High-DPI rendering for ultra-crisp image quality', 'Convert all pages or select specific pages to export', 'Output to PNG with transparency or lightweight JPG', 'Download individual images or all pages in a ZIP'],
    howToUse: ['Upload your PDF document', 'Choose output format (JPG or PNG) and rendering quality', 'Select the pages you want to render as images', 'Download your converted page images'],
    supportedFormats: ['PDF to JPG / PNG / WebP'],
    faqs: [
      { question: 'What DPI resolution are PDF pages rendered at?', answer: 'You can render pages at standard 150 DPI for web sharing or up to 300 DPI for high-resolution print quality.' }
    ],
    relatedTools: ['image-to-pdf', 'pdf-split', 'image-converter', 'pdf-compress']
  },
  'image-to-pdf': {
    id: 'image-to-pdf',
    name: 'JPG to PDF Converter',
    category: 'pdf',
    categoryName: 'PDF Tools',
    categoryHref: '/tools/pdf',
    href: '/tools/pdf/image-to-pdf',
    title: 'Free JPG to PDF Converter Online - Convert Photos to PDF | MegaBox',
    description: 'Convert JPG, PNG, and WebP images into a single professional PDF document online. Customize page margins, orientation, and ordering for free.',
    keywords: ['jpg to pdf', 'convert image to pdf', 'png to pdf converter', 'photos to pdf document', 'combine pictures into pdf', 'free photo to pdf'],
    features: ['Convert multiple images into a multi-page PDF', 'Adjust page orientation (portrait, landscape, or auto)', 'Configure page margins and image fit settings', 'Drag and drop to reorder images before PDF creation'],
    howToUse: ['Upload one or more photos (JPG, PNG, WebP)', 'Arrange the page order by dragging the thumbnails', 'Configure page size (A4, Letter, Auto) and margins', 'Click Create PDF and download your document'],
    supportedFormats: ['JPG', 'PNG', 'WebP', 'AVIF', 'BMP to PDF'],
    faqs: [
      { question: 'Can I combine multiple pictures into a single PDF document?', answer: 'Yes! Drag and drop all your images, arrange them in your preferred sequence, and they will be compiled into one multi-page PDF.' }
    ],
    relatedTools: ['pdf-to-image', 'pdf-merge', 'pdf-compress', 'image-merger']
  },
  'pdf-security': {
    id: 'pdf-security',
    name: 'PDF Security & Password',
    category: 'pdf',
    categoryName: 'PDF Tools',
    categoryHref: '/tools/pdf',
    href: '/tools/pdf/security',
    title: 'Free PDF Password Protect & Unlock Tool Online | MegaBox',
    description: 'Encrypt your PDF documents with secure passwords or unlock password-protected PDFs online. Fast, secure, and 100% in-browser processing.',
    keywords: ['protect pdf', 'add password to pdf', 'encrypt pdf online', 'unlock pdf free', 'remove pdf password', 'secure pdf document'],
    features: ['Strong password encryption for sensitive documents', 'Unlock protected PDFs with your known password', 'Zero server storage – passwords are never sent over the web', 'Preserves all original document content and formatting'],
    howToUse: ['Upload your PDF file', 'Select Protect to set an encryption password or Unlock to decrypt', 'Enter the password and process instantly', 'Download your secured or unlocked PDF'],
    supportedFormats: ['PDF (.pdf)'],
    faqs: [
      { question: 'Can anyone see the password I set on my PDF?', answer: 'No. All encryption happens locally inside your browser memory; passwords and files are never transmitted to any external server.' }
    ],
    relatedTools: ['pdf-metadata', 'pdf-compress', 'pdf-merge', 'pdf-split']
  },
  'pdf-metadata': {
    id: 'pdf-metadata',
    name: 'PDF Metadata Editor',
    category: 'pdf',
    categoryName: 'PDF Tools',
    categoryHref: '/tools/pdf',
    href: '/tools/pdf/metadata',
    title: 'Free PDF Metadata Editor Online - Edit Title & Author | MegaBox',
    description: 'View and edit PDF metadata including title, author, subject, keywords, and creation date online for free with 100% client-side privacy.',
    keywords: ['pdf metadata editor', 'edit pdf title author', 'change pdf metadata online', 'view pdf properties', 'strip pdf metadata', 'pdf properties editor'],
    features: ['Edit Title, Author, Subject, Keywords, and Producer fields', 'Inspect existing document creation and modification dates', 'One-click metadata cleansing for privacy', 'Instant export with updated metadata tags'],
    howToUse: ['Upload your PDF document', 'View the current document properties', 'Edit or clear any metadata fields', 'Click Save & Download to export the updated PDF'],
    supportedFormats: ['PDF (.pdf)'],
    faqs: [
      { question: 'Why should I edit my PDF metadata?', answer: 'Editing metadata ensures professional presentation when sharing documents and allows you to remove personal author details before public publishing.' }
    ],
    relatedTools: ['pdf-security', 'exif-viewer', 'pdf-compress', 'pdf-split']
  },

  // ── Video Tools ───────────────────────────────────────────
  'video-compress': {
    id: 'video-compress',
    name: 'Compress Video',
    category: 'video',
    categoryName: 'Video Tools',
    categoryHref: '/tools/video',
    href: '/tools/video/compress',
    title: 'Free Video Compressor Online - Reduce Video Size | MegaBox',
    description: 'Compress MP4, WebM, and MOV videos online without quality loss. Powered by in-browser FFmpeg WebAssembly with 100% private processing.',
    keywords: ['compress video', 'reduce video size online', 'free video compressor', 'compress mp4 without losing quality', 'shrink video for email', 'ffmpeg wasm video compression'],
    features: ['High-efficiency H.264 / WebM compression', 'Preset size targets (Discord 25MB, Email 10MB, WhatsApp)', 'Adjustable resolution downscaling (1080p to 720p/480p)', 'No watermarks, no file upload limits'],
    howToUse: ['Upload your video file (MP4, WebM, MOV, etc.)', 'Select a preset compression level or target size', 'Click Compress to process locally with WebAssembly', 'Download your optimized, lightweight video'],
    supportedFormats: ['MP4', 'WebM', 'MOV', 'AVI', 'MKV'],
    faqs: [
      { question: 'How can video compression run without server uploads?', answer: 'MegaBox utilizes FFmpeg compiled to WebAssembly (WASM), which runs the complete encoding engine directly in your browser using your computer hardware.' },
      { question: 'Will my compressed video have a watermark?', answer: 'No! MegaBox never adds watermarks to your videos. All output is 100% clean and free.' }
    ],
    relatedTools: ['video-convert', 'video-trim', 'video-crop', 'video-to-gif']
  },
  'video-convert': {
    id: 'video-convert',
    name: 'Convert Video',
    category: 'video',
    categoryName: 'Video Tools',
    categoryHref: '/tools/video',
    href: '/tools/video/convert',
    title: 'Free Video Converter Online - Convert MP4, WebM, MOV | MegaBox',
    description: 'Convert video formats between MP4, WebM, MOV, AVI, and MKV online for free. Fast, high-quality, in-browser conversion powered by FFmpeg.',
    keywords: ['video converter', 'convert mov to mp4', 'convert webm to mp4 online', 'free video converter', 'mp4 converter online', 'ffmpeg video format converter'],
    features: ['Convert between MP4, WebM, MKV, AVI, and MOV', 'Adjust video bitrate, framerate, and audio codecs', 'Hardware-accelerated client-side encoding', 'No file size caps or server queues'],
    howToUse: ['Select the video file you want to convert', 'Choose your desired output container format (e.g. MP4)', 'Click Convert Video to start in-browser transcoding', 'Save the converted video file'],
    supportedFormats: ['MP4', 'WebM', 'MOV', 'AVI', 'MKV', 'FLV'],
    faqs: [
      { question: 'What is the most compatible video format?', answer: 'MP4 with H.264 video and AAC audio is supported across virtually all smartphones, web browsers, televisions, and social platforms.' }
    ],
    relatedTools: ['video-compress', 'video-to-audio', 'video-to-gif', 'video-trim']
  },
  'video-trim': {
    id: 'video-trim',
    name: 'Trim Video',
    category: 'video',
    categoryName: 'Video Tools',
    categoryHref: '/tools/video',
    href: '/tools/video/trim',
    title: 'Free Video Trimmer Online - Cut & Split Video Clips | MegaBox',
    description: 'Cut and trim video clips online with millisecond precision. Remove unwanted sections, preview in real time, and download without watermarks.',
    keywords: ['trim video', 'cut video online', 'video cutter free', 'split video clip', 'trim mp4 online', 'shorten video'],
    features: ['Precise start and end timestamp sliders', 'Interactive video player with live frame preview', 'Lossless fast cut mode without re-encoding', 'No watermarks and unlimited usage'],
    howToUse: ['Upload your video clip', 'Drag the timeline handles to set start and end points', 'Preview the trimmed segment in the player', 'Click Trim & Export to download'],
    supportedFormats: ['MP4', 'WebM', 'MOV', 'MKV'],
    faqs: [
      { question: 'Can I cut out the middle of a video?', answer: 'You can extract specific segments or trim either end of the clip with exact timestamp controls.' }
    ],
    relatedTools: ['video-crop', 'video-speed', 'video-to-gif', 'video-compress']
  },
  'video-crop': {
    id: 'video-crop',
    name: 'Crop Video',
    category: 'video',
    categoryName: 'Video Tools',
    categoryHref: '/tools/video',
    href: '/tools/video/crop',
    title: 'Free Video Cropper Online - Crop Video Dimensions | MegaBox',
    description: 'Crop video dimensions online to remove black bars or adapt videos to 1:1, 16:9, or 9:16 aspect ratios for TikTok, Reels, and YouTube.',
    keywords: ['crop video', 'video cropper online', 'crop video for instagram', 'crop video 9:16', 'remove black bars from video', 'change video dimensions'],
    features: ['Visual crop rectangle with interactive handles', 'Social media presets: 16:9, 9:16, 1:1, 4:5', 'Real-time video frame preview', 'Fast WebAssembly-driven rendering'],
    howToUse: ['Upload your video file', 'Select an aspect ratio preset or draw a custom crop area', 'Position the crop window over your focus area', 'Export and download the cropped video'],
    supportedFormats: ['MP4', 'WebM', 'MOV'],
    faqs: [
      { question: 'How do I crop a landscape video for TikTok or Instagram Reels?', answer: 'Select the 9:16 preset in the cropper, position it over the subject, and export. The video will be perfectly framed for mobile vertical viewing.' }
    ],
    relatedTools: ['video-rotate', 'video-trim', 'aspect-ratio', 'video-compress']
  },
  'video-rotate': {
    id: 'video-rotate',
    name: 'Rotate Video',
    category: 'video',
    categoryName: 'Video Tools',
    categoryHref: '/tools/video',
    href: '/tools/video/rotate',
    title: 'Free Rotate Video Online - 90°, 180°, Flip & Mirror | MegaBox',
    description: 'Rotate sideways or upside-down videos 90, 180, or 270 degrees online. Flip and mirror videos horizontally or vertically with complete privacy.',
    keywords: ['rotate video online', 'fix sideways video', 'rotate mp4 90 degrees', 'flip video horizontally', 'mirror video online', 'video orientation fix'],
    features: ['Rotate 90° clockwise, 90° counterclockwise, or 180°', 'Horizontal flip (mirror effect) and vertical flip', 'Correct mobile phone orientation metadata', 'High-speed browser processing'],
    howToUse: ['Upload the video you want to rotate', 'Click the Rotate 90° or Flip buttons', 'Preview the reoriented video in the player', 'Click Export to download your corrected video'],
    supportedFormats: ['MP4', 'WebM', 'MOV'],
    faqs: [
      { question: 'Why do smartphone videos sometimes record upside down or sideways?', answer: 'Smartphones store orientation in metadata tags that some media players fail to read. Rotating the actual video frames permanently fixes this issue across all platforms.' }
    ],
    relatedTools: ['video-crop', 'video-trim', 'transform', 'video-speed']
  },
  'video-speed': {
    id: 'video-speed',
    name: 'Change Video Speed',
    category: 'video',
    categoryName: 'Video Tools',
    categoryHref: '/tools/video',
    href: '/tools/video/speed',
    title: 'Free Video Speed Controller Online - Slow Motion & Fast | MegaBox',
    description: 'Speed up or slow down videos online (0.25x to 4x). Create smooth slow-motion or fast-motion timelapse videos with optional pitch correction.',
    keywords: ['change video speed', 'speed up video online', 'slow motion video maker', 'fast forward video', 'video speed controller', 'timelapse maker'],
    features: ['Speed adjustment from 0.25x (slow-mo) up to 4.0x (hyperlapse)', 'Audio pitch correction option to prevent squeaky voices', 'Live video preview at selected playback speed', 'Export without quality degradation'],
    howToUse: ['Upload your video file', 'Choose a speed multiplier (0.5x, 1.5x, 2x, etc.)', 'Test the playback in the preview player', 'Click Export to render and download'],
    supportedFormats: ['MP4', 'WebM', 'MOV'],
    faqs: [
      { question: 'Can I keep the original audio pitch when speeding up video?', answer: 'Yes, our pitch correction option keeps speech natural and prevents the "chipmunk" effect.' }
    ],
    relatedTools: ['video-trim', 'video-to-gif', 'audio-speed', 'video-compress']
  },
  'video-to-audio': {
    id: 'video-to-audio',
    name: 'Video to Audio Converter',
    category: 'video',
    categoryName: 'Video Tools',
    categoryHref: '/tools/video',
    href: '/tools/video/to-audio',
    title: 'Free Video to Audio Converter Online - Extract MP3 & WAV | MegaBox',
    description: 'Extract audio tracks from video files online. Convert MP4, WebM, and MOV to high-bitrate MP3, WAV, AAC, or OGG in your browser.',
    keywords: ['video to audio', 'extract audio from video', 'convert mp4 to mp3 online', 'extract soundtrack from video', 'video to wav', 'save video sound as mp3'],
    features: ['Extract crystal-clear audio from any video container', 'Output to MP3 (up to 320 kbps), WAV, AAC, and OGG', 'Fast stream-copy extraction when format matches', '100% private – no server uploads'],
    howToUse: ['Upload the video containing the audio you want', 'Select the output audio format (MP3, WAV, AAC)', 'Select target bitrate (128k, 192k, 320k)', 'Click Extract Audio and download your track'],
    supportedFormats: ['MP4, WebM, MOV, AVI to MP3 / WAV / AAC'],
    faqs: [
      { question: 'What bitrate should I choose for extracted music?', answer: '320 kbps delivers maximum MP3 audio fidelity, while 192 kbps offers an ideal balance of quality and small file size.' }
    ],
    relatedTools: ['audio-compress', 'audio-convert', 'video-audio-manager', 'audio-trim']
  },
  'video-to-gif': {
    id: 'video-to-gif',
    name: 'Video to GIF Converter',
    category: 'video',
    categoryName: 'Video Tools',
    categoryHref: '/tools/video',
    href: '/tools/video/to-gif',
    title: 'Free Video to GIF Converter Online - Animated GIF Maker | MegaBox',
    description: 'Convert video clips into animated GIFs online for free. Adjust framerate, resolution, loop count, and color palettes with instant preview.',
    keywords: ['video to gif', 'convert mp4 to gif online', 'animated gif maker', 'make gif from video', 'gif converter free', 'high quality gif maker'],
    features: ['Generate high-quality 256-color optimized GIFs', 'Trim clip segment with start and end time markers', 'Control FPS (10, 15, 24, 30) and resolution scaling', 'Optimized palette generation for minimum banding'],
    howToUse: ['Upload your video file', 'Select the segment of the video to turn into a GIF', 'Choose framerate and output width (e.g. 480px, 15 FPS)', 'Generate and download your animated GIF'],
    supportedFormats: ['MP4, WebM, MOV to GIF'],
    faqs: [
      { question: 'Why are GIFs sometimes very large files?', answer: 'GIF is an uncompressed frame-by-frame format. Keeping the duration short (under 6 seconds) and FPS around 15 produces crisp, lightweight GIFs.' }
    ],
    relatedTools: ['video-trim', 'video-speed', 'video-compress', 'image-converter']
  },
  'video-audio-manager': {
    id: 'video-audio-manager',
    name: 'Video Audio Manager',
    category: 'video',
    categoryName: 'Video Tools',
    categoryHref: '/tools/video',
    href: '/tools/video/audio-manager',
    title: 'Free Video Audio Manager - Mute, Remove or Replace Sound | MegaBox',
    description: 'Mute video audio, remove unwanted background sounds, or replace audio tracks with new music online. 100% private in-browser processing.',
    keywords: ['remove audio from video', 'mute video online', 'replace audio in video', 'video sound remover', 'add music to video', 'silent video generator'],
    features: ['One-click audio track removal (mute)', 'Add background music or voiceovers to video', 'Volume adjustment and audio-video synchronization', 'No re-compression of video stream for instant speed'],
    howToUse: ['Upload your video file', 'Choose Mute Audio or Replace with New Audio File', 'If replacing, upload your soundtrack and adjust volume', 'Download the updated video'],
    supportedFormats: ['MP4', 'WebM', 'MOV', 'MKV'],
    faqs: [
      { question: 'Does muting a video reduce its visual quality?', answer: 'No. Removing the audio track only strips the audio stream while keeping 100% of the original video pixel data untouched.' }
    ],
    relatedTools: ['video-to-audio', 'video-compress', 'audio-volume', 'video-convert']
  },

  // ── Audio Tools ───────────────────────────────────────────
  'audio-compress': {
    id: 'audio-compress',
    name: 'Compress Audio',
    category: 'audio',
    categoryName: 'Audio Tools',
    categoryHref: '/tools/audio',
    href: '/tools/audio/compress',
    title: 'Free Audio Compressor Online - Reduce MP3 & WAV Size | MegaBox',
    description: 'Compress MP3, WAV, AAC, and FLAC audio files online for free. Reduce file size for email, podcasts, and web playback without muddy sound.',
    keywords: ['compress audio', 'reduce mp3 size online', 'free audio compressor', 'shrink audio file', 'compress wav to mp3', 'audio file size reducer'],
    features: ['High-efficiency MP3 and AAC audio compression', 'Select target bitrate: 64k, 96k, 128k, 192k, 256k, 320k', 'Mono or stereo channel downmixing', '100% client-side privacy – songs stay on your device'],
    howToUse: ['Upload your audio file', 'Select your preferred bitrate and channel options', 'Click Compress Audio to encode via WebAssembly', 'Download your smaller audio file'],
    supportedFormats: ['MP3', 'WAV', 'AAC', 'FLAC', 'OGG', 'M4A'],
    faqs: [
      { question: 'Which bitrate should I choose for voice recordings and podcasts?', answer: '64 kbps to 96 kbps is ideal for speech and podcasts. For music tracks, 128 kbps to 192 kbps offers clear fidelity with great compression.' }
    ],
    relatedTools: ['audio-convert', 'audio-trim', 'audio-volume', 'video-to-audio']
  },
  'audio-convert': {
    id: 'audio-convert',
    name: 'Convert Audio',
    category: 'audio',
    categoryName: 'Audio Tools',
    categoryHref: '/tools/audio',
    href: '/tools/audio/convert',
    title: 'Free Audio Converter Online - Convert MP3, WAV, FLAC, AAC | MegaBox',
    description: 'Convert audio files between MP3, WAV, AAC, FLAC, OGG, and M4A online for free. Fast, lossy and lossless in-browser transcoding.',
    keywords: ['audio converter', 'convert wav to mp3 online', 'convert flac to mp3', 'free audio format converter', 'm4a to mp3 converter', 'aac to mp3'],
    features: ['Convert between 6+ popular audio formats', 'Lossless conversion to WAV or FLAC', 'High-quality VBR and CBR MP3 encoding', 'Instant local conversion without server waiting'],
    howToUse: ['Upload an audio file to convert', 'Choose your target format (e.g. MP3 or WAV)', 'Select audio bitrate and sample rate', 'Click Convert and download your new track'],
    supportedFormats: ['MP3', 'WAV', 'AAC', 'FLAC', 'OGG', 'M4A'],
    faqs: [
      { question: 'What is the difference between WAV and MP3?', answer: 'WAV is an uncompressed, lossless audio format offering studio-quality sound at larger file sizes. MP3 is compressed, reducing file size by 90% while retaining great quality.' }
    ],
    relatedTools: ['audio-compress', 'audio-trim', 'video-to-audio', 'audio-ringtone']
  },
  'audio-trim': {
    id: 'audio-trim',
    name: 'Trim Audio',
    category: 'audio',
    categoryName: 'Audio Tools',
    categoryHref: '/tools/audio',
    href: '/tools/audio/trim',
    title: 'Free Audio Trimmer Online - Cut & Split Music Files | MegaBox',
    description: 'Cut, trim, and split audio files online with waveform visualization. Create ringtones, remove silence, and export in MP3 or WAV.',
    keywords: ['trim audio', 'cut audio online', 'mp3 cutter free', 'audio trimmer online', 'cut songs online', 'music splitter'],
    features: ['Interactive visual audio waveform editor', 'Millisecond-accurate start and end markers', 'Fade in and fade out effects for smooth transitions', 'Live playback preview before saving'],
    howToUse: ['Upload your song or audio clip', 'Drag the selection handles along the waveform', 'Preview the selected segment using the play button', 'Click Trim & Download to export'],
    supportedFormats: ['MP3', 'WAV', 'AAC', 'FLAC', 'OGG'],
    faqs: [
      { question: 'Can I add fade-in and fade-out effects to my cut audio?', answer: 'Yes! Toggle the fade options to prevent harsh clicks and ensure smooth volume ramp-up and ramp-down.' }
    ],
    relatedTools: ['audio-ringtone', 'audio-merger', 'audio-speed', 'audio-compress']
  },
  'audio-merger': {
    id: 'audio-merger',
    name: 'Merge Audio',
    category: 'audio',
    categoryName: 'Audio Tools',
    categoryHref: '/tools/audio',
    href: '/tools/audio/merger',
    title: 'Free Audio Merger Online - Combine Multiple Songs | MegaBox',
    description: 'Combine multiple audio tracks into a single seamless audio file online. Drag to reorder songs, adjust spacing, and export to MP3.',
    keywords: ['merge audio', 'combine songs online', 'join audio files free', 'audio joiner', 'merge mp3 files', 'music combiner'],
    features: ['Combine unlimited audio tracks in sequence', 'Drag and drop track reordering', 'Automatic sample rate normalization', 'Seamless gapless playback or custom pauses'],
    howToUse: ['Upload two or more audio tracks', 'Arrange the tracks into your desired playlist sequence', 'Click Merge Audio to process the composite stream', 'Download your merged MP3 track'],
    supportedFormats: ['MP3', 'WAV', 'AAC', 'FLAC', 'OGG'],
    faqs: [
      { question: 'Can I join audio files of different formats like MP3 and WAV?', answer: 'Yes, our engine automatically normalizes different formats and sample rates into a single cohesive output file.' }
    ],
    relatedTools: ['audio-trim', 'audio-effects', 'audio-convert', 'image-merger']
  },
  'audio-volume': {
    id: 'audio-volume',
    name: 'Volume & Channel Booster',
    category: 'audio',
    categoryName: 'Audio Tools',
    categoryHref: '/tools/audio',
    href: '/tools/audio/volume',
    title: 'Free Audio Volume Booster Online - Increase & Balance Sound | MegaBox',
    description: 'Boost audio volume up to 500% or normalize quiet audio tracks online. Manage stereo channels, balance pan, and convert to mono.',
    keywords: ['boost audio volume', 'volume booster online', 'increase mp3 volume', 'normalize audio volume', 'stereo to mono converter', 'sound amplifier online'],
    features: ['Volume boost up to 500% with soft-clipping limiter', 'Peak volume normalization to prevent distortion', 'Left/Right stereo panning and balance controls', 'Stereo to mono downmixing'],
    howToUse: ['Upload your audio file', 'Adjust the volume slider or click Normalize Audio', 'Test the amplified sound in the preview player', 'Download your boosted audio track'],
    supportedFormats: ['MP3', 'WAV', 'AAC', 'FLAC'],
    faqs: [
      { question: 'Will boosting volume cause clipping or distortion?', answer: 'Our integrated audio limiter smooths out peaks to ensure clean amplification without harsh digital distortion.' }
    ],
    relatedTools: ['audio-compress', 'audio-speed', 'video-audio-manager', 'audio-effects']
  },
  'audio-speed': {
    id: 'audio-speed',
    name: 'Speed & Pitch Changer',
    category: 'audio',
    categoryName: 'Audio Tools',
    categoryHref: '/tools/audio',
    href: '/tools/audio/speed',
    title: 'Free Audio Speed & Pitch Changer Online - Slowed & Nightcore | MegaBox',
    description: 'Change audio tempo and playback speed (0.5x to 2x) with independent pitch shift controls online. Create slowed, reverb, or nightcore tracks.',
    keywords: ['change audio speed', 'audio pitch changer online', 'slowed and reverb maker', 'nightcore generator online', 'change song tempo', 'speed up mp3'],
    features: ['Independent tempo (speed) and musical pitch semitone controls', 'Slow down for music practice or speech transcription', 'Speed up for quick podcast listening', 'High-fidelity phase vocoder audio rendering'],
    howToUse: ['Upload your audio file', 'Set desired speed multiplier (0.5x to 2.0x)', 'Adjust pitch up or down by semitones if desired', 'Download the modified track'],
    supportedFormats: ['MP3', 'WAV', 'AAC', 'FLAC'],
    faqs: [
      { question: 'Can I change speed without changing pitch?', answer: 'Yes! By default, pitch is locked so changing tempo does not alter musical key or vocal timbre.' }
    ],
    relatedTools: ['audio-effects', 'audio-trim', 'video-speed', 'audio-ringtone']
  },
  'audio-recorder': {
    id: 'audio-recorder',
    name: 'Audio Voice Recorder',
    category: 'audio',
    categoryName: 'Audio Tools',
    categoryHref: '/tools/audio',
    href: '/tools/audio/recorder',
    title: 'Free Online Voice Recorder - Record Microphone Audio | MegaBox',
    description: 'Record high-quality audio directly from your microphone online. Live waveform feedback, pause/resume, and instant MP3 or WAV export.',
    keywords: ['voice recorder online', 'record audio in browser', 'microphone recorder free', 'online dictaphone', 'record voice note', 'browser mic recording'],
    features: ['High-definition microphone recording with zero lag', 'Live animated waveform visualization while speaking', 'Pause, resume, and review controls before saving', 'Export directly to MP3 or lossless WAV'],
    howToUse: ['Click Start Recording and allow microphone access in your browser', 'Speak or play audio into your microphone', 'Click Stop when finished', 'Listen to your recording and click Download'],
    supportedFormats: ['MP3', 'WAV', 'WebM Audio'],
    faqs: [
      { question: 'Are my microphone recordings saved on a server?', answer: 'Never. Recordings exist only in your browser memory and are saved directly to your local download folder.' }
    ],
    relatedTools: ['audio-trim', 'audio-compress', 'audio-noise-remover', 'audio-volume']
  },
  'audio-effects': {
    id: 'audio-effects',
    name: 'Audio Effects',
    category: 'audio',
    categoryName: 'Audio Tools',
    categoryHref: '/tools/audio',
    href: '/tools/audio/effects',
    title: 'Free Online Audio Effects - Reverb, Echo, Equalizer & Bass | MegaBox',
    description: 'Apply studio audio effects to songs online. Add reverb, echo, bass boost, treble enhancement, and 3D spatial sound in your browser.',
    keywords: ['audio effects online', 'reverb generator online', 'bass booster online', 'echo effect on audio', 'free online equalizer', 'music sound effects'],
    features: ['Concert hall and studio reverb simulation', 'Customizable echo delay and feedback intensity', 'Bass boost and treble tone equalizer', 'Real-time wet/dry effect blend controls'],
    howToUse: ['Upload your audio track', 'Select desired effects: Reverb, Echo, Bass Boost, or Filter', 'Adjust sliders while listening to the preview', 'Export and download the enhanced track'],
    supportedFormats: ['MP3', 'WAV', 'AAC', 'FLAC'],
    faqs: [
      { question: 'Can I combine multiple effects simultaneously?', answer: 'Yes! You can layer bass boost with room reverb and echo to craft customized spatial audio soundscapes.' }
    ],
    relatedTools: ['audio-speed', 'audio-volume', 'audio-ringtone', 'audio-trim']
  },
  'audio-ringtone': {
    id: 'audio-ringtone',
    name: 'Ringtone Maker',
    category: 'audio',
    categoryName: 'Audio Tools',
    categoryHref: '/tools/audio',
    href: '/tools/audio/ringtone',
    title: 'Free Ringtone Maker Online - Cut MP3 for iPhone & Android | MegaBox',
    description: 'Create custom ringtones and notification sounds from any song online. Millisecond precision, smooth fade-in/out, and export to MP3 or M4R.',
    keywords: ['ringtone maker online', 'make ringtone from song', 'iphone ringtone m4r', 'android ringtone mp3', 'create ringtone free', 'notification sound cutter'],
    features: ['Designed for 30-second ringtones and short notification tones', 'Smooth fade-in and fade-out to prevent abrupt sound bursts', 'Visual waveform trimmer with looping preview', 'Supports iPhone (M4R) and Android (MP3) outputs'],
    howToUse: ['Upload your favorite song', 'Drag markers to choose your favorite 20-30 second chorus', 'Enable fade in/out for smooth transitions', 'Download in MP3 (Android) or M4R (iPhone) format'],
    supportedFormats: ['MP3', 'WAV', 'M4R', 'AAC', 'M4A'],
    faqs: [
      { question: 'What is the recommended length for a phone ringtone?', answer: 'Ringtones typically loop every 20 to 30 seconds. Notification alerts are best kept between 1 and 3 seconds.' }
    ],
    relatedTools: ['audio-trim', 'audio-volume', 'audio-effects', 'audio-convert']
  },
  'audio-visualizer': {
    id: 'audio-visualizer',
    name: 'Audio Visualizer',
    category: 'audio',
    categoryName: 'Audio Tools',
    categoryHref: '/tools/audio',
    href: '/tools/audio/visualizer',
    title: 'Free Audio Visualizer Online - Generate Video from Sound | MegaBox',
    description: 'Generate stunning animated audio visualizer videos from your music tracks online. Spectrum bars, radial waves, and export to MP4 for YouTube.',
    keywords: ['audio visualizer online', 'music visualizer video generator', 'sound spectrum video maker', 'audio wave video', 'youtube music video generator', 'free audio visualizer'],
    features: ['Real-time FFT audio frequency analysis', 'Multiple styles: spectrum bars, circular waveforms, and particle glow', 'Custom background colors, gradients, or background images', 'Render and export directly to 1080p MP4 video'],
    howToUse: ['Upload an audio track and optional background artwork', 'Select your preferred visualizer animation style and color palette', 'Preview the audio-reactive animation in real time', 'Click Render Video to export as an MP4'],
    supportedFormats: ['MP3 / WAV to MP4 Video'],
    faqs: [
      { question: 'Can I upload this generated video directly to YouTube or Instagram?', answer: 'Yes! The exported MP4 video is rendered in standard 1080p format, ready for direct upload to YouTube, TikTok, or Instagram.' }
    ],
    relatedTools: ['video-to-audio', 'audio-effects', 'video-convert', 'audio-compress']
  },
  'audio-noise-remover': {
    id: 'audio-noise-remover',
    name: 'Noise Remover',
    category: 'audio',
    categoryName: 'Audio Tools',
    categoryHref: '/tools/audio',
    href: '/tools/audio/noise-remover',
    title: 'Free Audio Noise Remover Online - Clean Up Background Noise | MegaBox',
    description: 'Reduce hiss, hum, wind, and background noise from voice recordings online. Enhance vocal clarity with private in-browser audio filtering.',
    keywords: ['remove background noise from audio', 'audio noise reduction online', 'clean up voice recording', 'hiss remover', 'free noise cancellation', 'audio cleaner'],
    features: ['Spectral noise gate to reduce steady hums and hiss', 'High-pass and low-pass voice bandpass filters', 'Real-time noise reduction preview', 'Zero data uploads – confidential recordings stay private'],
    howToUse: ['Upload your noisy voice recording', 'Select noise reduction intensity (Low, Medium, High)', 'Listen to the cleaned preview track', 'Download your enhanced, noise-reduced audio'],
    supportedFormats: ['MP3', 'WAV', 'AAC', 'M4A'],
    faqs: [
      { question: 'What types of noise can be removed?', answer: 'Constant background sounds such as microphone hiss, air conditioning hums, and low-frequency rumble are reduced most effectively.' }
    ],
    relatedTools: ['audio-volume', 'audio-vocal-remover', 'audio-recorder', 'audio-compress']
  },
  'audio-vocal-remover': {
    id: 'audio-vocal-remover',
    name: 'Vocal Remover',
    category: 'audio',
    categoryName: 'Audio Tools',
    categoryHref: '/tools/audio',
    href: '/tools/audio/vocal-remover',
    title: 'Free Vocal Remover Online - Create Karaoke & Acapella Tracks | MegaBox',
    description: 'Remove vocals from songs to create instrumental karaoke tracks or isolate acapella vocals online. 100% free and in-browser processing.',
    keywords: ['vocal remover', 'create karaoke track online', 'isolate vocals from song', 'free acapella maker', 'instrumental music maker', 'remove voice from song'],
    features: ['Center-channel cancellation and phase inversion algorithms', 'Isolate backing instrumental tracks for karaoke', 'Adjustable vocal extraction threshold', 'Export clean instrumental audio to MP3 or WAV'],
    howToUse: ['Upload a stereo music track', 'Select Instrumental or Acapella mode', 'Fine-tune the vocal frequency threshold', 'Download your custom karaoke track'],
    supportedFormats: ['MP3', 'WAV', 'FLAC', 'AAC'],
    faqs: [
      { question: 'Does this tool require stereo audio?', answer: 'Yes, center-channel vocal extraction relies on phase differences between left and right stereo channels to isolate lead vocals.' }
    ],
    relatedTools: ['audio-noise-remover', 'audio-effects', 'audio-volume', 'audio-speed']
  }
};

/**
 * Construct full Next.js Metadata for any tool by tool ID
 */
export function constructToolMetadata(toolId: string): Metadata {
  const tool = toolsSEO[toolId];
  if (!tool) {
    return {
      title: 'Online Media Tool | MegaBox',
      description: 'Free, fast, and secure client-side media and developer tools.'
    };
  }

  const canonicalUrl = `${SITE_URL}${tool.href}`;

  return {
    title: tool.title,
    description: tool.description,
    keywords: tool.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: tool.title,
      description: tool.description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type: 'website',
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: tool.title,
      description: tool.description,
    },
  };
}

/**
 * Construct full Next.js Metadata for any Category Page
 */
export function constructCategoryMetadata(category: 'image' | 'pdf' | 'video' | 'audio'): Metadata {
  const cat = categorySEO[category];
  if (!cat) {
    return {
      title: 'Tools Suite | MegaBox',
      description: 'Free client-side media tools.'
    };
  }

  const canonicalUrl = `${SITE_URL}${cat.href}`;

  return {
    title: cat.title,
    description: cat.description,
    keywords: cat.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: cat.title,
      description: cat.description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type: 'website',
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: cat.title,
      description: cat.description,
    },
  };
}

export function getToolSEO(toolId: string): ToolSEOData | undefined {
  return toolsSEO[toolId];
}

export function getCategorySEO(category: string): CategorySEOData | undefined {
  return categorySEO[category];
}
