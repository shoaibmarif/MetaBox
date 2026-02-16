import { createImage } from './cropUtils';

export interface BorderOptions {
    type: 'basic' | 'polaroid';
    color: string;
    width: number; // px. For polaroid, this modifies outer rim?
    radius: number; // px
}

export async function drawBorder(
    imageSrc: string,
    options: BorderOptions,
    format: string = 'image/jpeg'
): Promise<Blob | null> {
    const img = await createImage(imageSrc);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    if (options.type === 'basic') {
        const borderW = options.width;
        // Canvas size = image size + border * 2
        canvas.width = img.width + (borderW * 2);
        canvas.height = img.height + (borderW * 2);

        // Fill background (Border color)
        ctx.fillStyle = options.color;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw Image inside
        // If radius > 0, we need to clip the IMAGE, or just draw it on top?
        // Usually border is outside.
        // If we want rounded corners on the image itself, we need to clip.
        // Let's support rounded corners for the IMAGE.

        const x = borderW;
        const y = borderW;
        const w = img.width;
        const h = img.height;
        const r = options.radius;

        ctx.save();
        if (r > 0) {
            ctx.beginPath();
            ctx.moveTo(x + r, y);
            ctx.lineTo(x + w - r, y);
            ctx.quadraticCurveTo(x + w, y, x + w, y + r);
            ctx.lineTo(x + w, y + h - r);
            ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
            ctx.lineTo(x + r, y + h);
            ctx.quadraticCurveTo(x, y + h, x, y + h - r);
            ctx.lineTo(x, y + r);
            ctx.quadraticCurveTo(x, y, x + r, y);
            ctx.closePath();
            ctx.clip();
        }
        ctx.drawImage(img, x, y);
        ctx.restore();

    } else if (options.type === 'polaroid') {
        // Polaroid: White (or color) frame.
        // Top/Left/Right: fixed factor. Bottom: larger factor.
        // Let's say options.width controls the 'thin' side.

        const sidePadding = Math.max(20, img.width * 0.05); // Min 20px or 5%
        const bottomPadding = sidePadding * 4;

        canvas.width = img.width + (sidePadding * 2);
        canvas.height = img.height + sidePadding + bottomPadding;

        // Draw Frame
        ctx.fillStyle = options.color; // Usually white
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Shadow? Maybe confusing for flat image.

        // Draw Image
        ctx.drawImage(img, sidePadding, sidePadding);

        // Optional: Text? (Not implemented yet, maybe separate tool)
    }

    return new Promise((resolve) => {
        canvas.toBlob((blob) => resolve(blob), format, 0.95);
    });
}
