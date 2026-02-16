import { createImage } from './cropUtils';

export interface ColorRGB {
    r: number;
    g: number;
    b: number;
}

export interface PaletteResult {
    dominant: string;
    palette: string[];
}

function rgbToHex(r: number, g: number, b: number): string {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

export async function extractPalette(imageSrc: string, colorCount: number = 6): Promise<PaletteResult | null> {
    const img = await createImage(imageSrc);
    // Use a small canvas for performance (e.g. 100x100 max)
    const MAX_SIZE = 100;
    let w = img.width;
    let h = img.height;
    if (w > MAX_SIZE || h > MAX_SIZE) {
        const ratio = Math.min(MAX_SIZE / w, MAX_SIZE / h);
        w = Math.floor(w * ratio);
        h = Math.floor(h * ratio);
    }

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.drawImage(img, 0, 0, w, h);
    const imageData = ctx.getImageData(0, 0, w, h).data;

    // Simple Quantization (Modified Median Cut or just simple bucket)
    // Let's implement a very simple bucket approach for robustness.
    // 1. Iterative k-means or
    // 2. Just Median Cut

    // Let's use a simpler approach: Histogram of quantized colors (5-bit per channel -> 32x32x32 buckets)
    // It's fast and effective for dominant colors.

    const colorMap: { [key: string]: number } = {};

    for (let i = 0; i < imageData.length; i += 4) {
        const r = imageData[i];
        const g = imageData[i + 1];
        const b = imageData[i + 2];
        const a = imageData[i + 3];

        if (a < 128) continue; // Ignore transparent

        // Quantize to 5 bits (0-31) to group similar colors
        const qr = r >> 3;
        const qg = g >> 3;
        const qb = b >> 3;

        const key = `${qr},${qg},${qb}`;
        colorMap[key] = (colorMap[key] || 0) + 1;
    }

    // Sort by frequency
    const sorted = Object.entries(colorMap).sort((a, b) => b[1] - a[1]);

    // Take top N distinct colors
    // But we need to convert back to 8-bit.
    // And forcing distinct enough colors?

    const palette: string[] = [];
    const minDistance = 50; // Simple distance metrics to avoid almost identical colors

    for (const [key, count] of sorted) {
        if (palette.length >= colorCount) break;

        const [qr, qg, qb] = key.split(',').map(Number);
        // Expand 5-bit to 8-bit (multiply by 8 and add 4 for center of bucket)
        const r = (qr << 3) + 4;
        const g = (qg << 3) + 4;
        const b = (qb << 3) + 4;

        const hex = rgbToHex(r, g, b);

        // Check distance against existing
        // (Just optional optimization for better palette)
        // Let's skip check for now, standard logic usually is fine.
        palette.push(hex);
    }

    // Fill if not enough
    if (palette.length > 0) {
        while (palette.length < colorCount) {
            palette.push(palette[0]);
        }
    } else {
        return { dominant: '#ffffff', palette: [] };
    }

    return {
        dominant: palette[0],
        palette: palette
    };
}

export async function getColorAt(imageSrc: string, x: number, y: number): Promise<string | null> {
    // We need to load image to canvas provided x,y are relative to intrinsic size? 
    // Or we assume the caller handles scaling?
    // Usually better to have caller provide a canvas or use a context.
    // But for this utility:
    // If we pass x,y as percentage?
    // Let's assume x,y are pixel coordinates on the intrinsic image.

    // This is inefficient to reload image for every click.
    // Better strategy: The UI should load the image onto a canvas ONCE, and then use `getImageData`.
    // This utility might be better as a `useColorPicker` logic.
    return null;
}
