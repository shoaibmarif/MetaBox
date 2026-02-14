export type MenuItem = {
  title: string;
  href?: string;
  children?: { title: string; href: string }[];
};

export const menuItems: MenuItem[] = [
  { title: 'Compressor', href: '/compress' },
  { title: 'Edit Image', href: '/edit' },
  { title: 'Watermark', href: '/watermark' },
  {
    title: 'Converter',
    children: [
      { title: 'Image Converter', href: '/convert' },
      { title: 'Image to Base64', href: '/base64' },
      { title: 'ICO Generator', href: '/ico-generator' },
    ],
  },
  {
    title: 'Utilities',
    children: [
      { title: 'EXIF Viewer', href: '/exif' },
      { title: 'Color Picker', href: '/color-picker' },
    ],
  },
];
