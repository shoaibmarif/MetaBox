import { createImage } from './cropUtils';

export interface WatermarkOptions {
    type: 'text' | 'image';
    text?: string;
    image?: string | File; // URL or File
    font?: string;
    size?: number; // px for text, scale for image? or px height
    color?: string;
    opacity?: number;
    position?: 'center' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'custom';
    x?: number; // percentage or px
    y?: number; // percentage or px
    isPercentage?: boolean;
}

export async function drawWatermark(
    baseImageSrc: string,
    options: WatermarkOptions,
    format: string = 'image/jpeg'
): Promise<Blob | null> {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const baseImage = await createImage(baseImageSrc);
    canvas.width = baseImage.width;
    canvas.height = baseImage.height;

    // Draw base image
    ctx.drawImage(baseImage, 0, 0);

    // Prepare watermark
    ctx.globalAlpha = options.opacity ?? 1;

    let wx = 0;
    let wy = 0;
    let ww = 0;
    let wh = 0;

    if (options.type === 'text' && options.text) {
        const fontSize = options.size || 48;
        ctx.font = `${fontSize}px ${options.font || 'Arial'}`;
        ctx.fillStyle = options.color || '#ffffff';
        ctx.textBaseline = 'top';

        // Measure text
        const metrics = ctx.measureText(options.text);
        ww = metrics.width;
        wh = fontSize; // Approximate height

        // Calculate Position
        if (options.position === 'center') {
            wx = (canvas.width - ww) / 2;
            wy = (canvas.height - wh) / 2;
        } else if (options.position === 'top-left') {
            wx = 20; wy = 20;
        } else if (options.position === 'top-right') {
            wx = canvas.width - ww - 20; wy = 20;
        } else if (options.position === 'bottom-left') {
            wx = 20; wy = canvas.height - wh - 20;
        } else if (options.position === 'bottom-right') {
            wx = canvas.width - ww - 20; wy = canvas.height - wh - 20;
        } else {
            // Custom
            wx = options.isPercentage ? (options.x || 0) * canvas.width / 100 : (options.x || 0);
            wy = options.isPercentage ? (options.y || 0) * canvas.height / 100 : (options.y || 0);
        }

        ctx.fillText(options.text, wx, wy);

    } else if (options.type === 'image' && options.image) {
        // Load watermark image
        const wmSrc = typeof options.image === 'string' ? options.image : URL.createObjectURL(options.image);
        const wmImg = await createImage(wmSrc);

        // Scale logic
        // If size provided, use it as width or scale? 
        // Let's treat size as 'percentage of base width' roughly, or explicit px width.
        // Let's use 'scale' factor (1 = 100% of its original size? Or relational?)
        // Let's use 'width' in pixels if > 10, else percentage.
        // Actually simplest is explicit width.
        // If options.size is < 10, treat as scale (e.g. 0.5 = 50% of base width).
        // If > 10, treat as px.

        let targetW = wmImg.width;
        let targetH = wmImg.height;

        if (options.size) {
            if (options.size <= 5) { // Scale factor relative to BASE image width
                targetW = baseImage.width * options.size;
                targetH = targetW * (wmImg.height / wmImg.width);
            } else {
                targetW = options.size;
                targetH = targetW * (wmImg.height / wmImg.width);
            }
        }

        ww = targetW;
        wh = targetH;

        // Calculate Position
        if (options.position === 'center') {
            wx = (canvas.width - ww) / 2;
            wy = (canvas.height - wh) / 2;
        } else if (options.position === 'top-left') {
            wx = 20; wy = 20;
        } else if (options.position === 'top-right') {
            wx = canvas.width - ww - 20; wy = 20;
        } else if (options.position === 'bottom-left') {
            wx = 20; wy = canvas.height - wh - 20;
        } else if (options.position === 'bottom-right') {
            wx = canvas.width - ww - 20; wy = canvas.height - wh - 20;
        } else {
            // Custom
            wx = options.isPercentage ? (options.x || 0) * canvas.width / 100 : (options.x || 0);
            wy = options.isPercentage ? (options.y || 0) * canvas.height / 100 : (options.y || 0);
        }

        ctx.drawImage(wmImg, wx, wy, ww, wh);
        if (typeof options.image !== 'string') URL.revokeObjectURL(wmSrc);
    }

    return new Promise((resolve) => {
        canvas.toBlob((blob) => resolve(blob), format, 0.95);
    });
}
