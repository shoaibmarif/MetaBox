export type MenuItem = {
  title: string;
  href?: string;
  children?: { title: string; href: string }[];
};

export const menuItems: MenuItem[] = [
  {
    title: 'Image Tools',
    children: [
      { title: 'Compressor', href: '/tools/image/compress' },
      { title: 'Converter', href: '/tools/image/convert' },
      { title: 'Resize', href: '/tools/image/resize' },
      { title: 'Crop', href: '/tools/image/crop' },
      { title: 'Image Filters', href: '/tools/image/filters' },
      { title: 'Add Border', href: '/tools/image/border' },
      { title: 'Image Merger', href: '/tools/image/merger' },
      { title: 'Placeholder', href: '/tools/image/placeholder' },
      { title: 'Watermark', href: '/tools/image/watermark' },
      { title: 'Rotate & Flip', href: '/tools/image/transform' },
      { title: 'EXIF Viewer', href: '/tools/image/exif' },
      { title: 'Color Picker', href: '/tools/image/color-picker' },
      { title: 'Base64 Tool', href: '/tools/image/base64' },
      { title: 'ICO Generator', href: '/tools/image/ico-generator' },
      { title: 'Edit Image', href: '/tools/image/edit' },
    ],
  },
  {
    title: 'PDF Tools',
    children: [
      { title: 'Compress PDF', href: '/tools/pdf/compress' },
      { title: 'Merge PDF', href: '/tools/pdf/merge' },
      { title: 'Split PDF', href: '/tools/pdf/split' },
      { title: 'PDF to Image', href: '/tools/pdf/to-image' },
      { title: 'Image to PDF', href: '/tools/pdf/image-to-pdf' },
      { title: 'Protect/Unlock', href: '/tools/pdf/security' },
      { title: 'Edit Metadata', href: '/tools/pdf/metadata' },
    ]
  },
  {
    title: 'Video Tools',
    children: [
      { title: 'Compress Video', href: '/tools/video/compress' },
      { title: 'Convert Video', href: '/tools/video/convert' },
      { title: 'Trim Video', href: '/tools/video/trim' },
      { title: 'Crop Video', href: '/tools/video/crop' },
      { title: 'Rotate Video', href: '/tools/video/rotate' },
      { title: 'Video Speed', href: '/tools/video/speed' },
      { title: 'Video to Audio', href: '/tools/video/to-audio' },
      { title: 'Video to GIF', href: '/tools/video/to-gif' },
      { title: 'Audio Manager', href: '/tools/video/audio-manager' },
    ]
  },
  {
    title: 'Audio Tools',
    children: [
      { title: 'Compress Audio', href: '/tools/audio/compress' },
      { title: 'Convert Audio', href: '/tools/audio/convert' },
      { title: 'Trim Audio', href: '/tools/audio/trim' },
      { title: 'Merge Audio', href: '/tools/audio/merger' },
      { title: 'Volume/Channels', href: '/tools/audio/volume' },
      { title: 'Speed & Pitch', href: '/tools/audio/speed' },
      { title: 'Audio Effects', href: '/tools/audio/effects' },
      { title: 'Audio Recorder', href: '/tools/audio/recorder' },
      { title: 'Ringtone Maker', href: '/tools/audio/ringtone' },
      { title: 'Visualizer', href: '/tools/audio/visualizer' },
      { title: 'Noise Remover', href: '/tools/audio/noise-remover' },
      { title: 'Vocal Remover', href: '/tools/audio/vocal-remover' },
    ]
  }
];
