import { createImage } from './cropUtils';

export interface MergeOptions {
    layout: 'horizontal' | 'vertical' | 'grid';
    gap: number;
    backgroundColor: string;
    columns?: number; // For grid layout
    direction?: 'row' | 'column'; // implied by layout
}

export async function mergeImages(
    imageSources: string[],
    options: MergeOptions,
    format: string = 'image/jpeg'
): Promise<Blob | null> {
    if (imageSources.length === 0) return null;

    // Load all images
    const images = await Promise.all(imageSources.map(src => createImage(src)));

    let canvasWidth = 0;
    let canvasHeight = 0;
    const gap = options.gap || 0;

    // Calculate Dimensions
    if (options.layout === 'horizontal') {
        canvasWidth = images.reduce((acc, img) => acc + img.width, 0) + (gap * (images.length - 1));
        canvasHeight = Math.max(...images.map(img => img.height));
    } else if (options.layout === 'vertical') {
        canvasWidth = Math.max(...images.map(img => img.width));
        canvasHeight = images.reduce((acc, img) => acc + img.height, 0) + (gap * (images.length - 1));
    } else if (options.layout === 'grid') {
        const cols = options.columns || 2;
        // Simple grid: fixed columns, variable rows.
        // Row heights are determined by the max height in that row?
        // Or simple: Just wrap.
        // Let's assume uniform-ish grid or just wrap logic.

        // Calculate row heights and total width
        // This is complex for mixed sizes. 
        // Strategy: "Masonry" is hard. "Row" based grid is easier.
        // Let's do: Scale all images to same width? Or same height?
        // "Grid" usually implies uniform cells or messy collage.
        // For a simple tool:
        // 1. Find max width of a column?
        // Let's try: Arrange in rows.

        // Simplified Grid: 
        // 1. Determine cell width? No, keep original sizes.
        // 2. Just place them.
        // Let's use a "Row" approach. Fill row until cols reached.

        const rows: { width: number; height: number; images: HTMLImageElement[] }[] = [];
        let currentRow: HTMLImageElement[] = [];

        images.forEach((img, i) => {
            currentRow.push(img);
            if (currentRow.length === cols || i === images.length - 1) {
                const rowWidth = currentRow.reduce((acc, img) => acc + img.width, 0) + (gap * (currentRow.length - 1));
                const rowHeight = Math.max(...currentRow.map(img => img.height));
                rows.push({ width: rowWidth, height: rowHeight, images: [...currentRow] });
                currentRow = [];
            }
        });

        const maxRowWidth = Math.max(...rows.map(r => r.width));
        canvasWidth = maxRowWidth;
        canvasHeight = rows.reduce((acc, r) => acc + r.height, 0) + (gap * (rows.length - 1));
    }

    const canvas = document.createElement('canvas');
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    // Fill Background
    ctx.fillStyle = options.backgroundColor;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    // Draw Images
    let currentX = 0;
    let currentY = 0;

    if (options.layout === 'horizontal') {
        // Center vertically?
        // Let's Align Top for now.
        images.forEach((img, i) => {
            ctx.drawImage(img, currentX, (canvasHeight - img.height) / 2); // Center Vertically by default? Or Top? 
            // Let's center align smaller images in the strip.
            currentX += img.width + gap;
        });
    } else if (options.layout === 'vertical') {
        // Center Horizontally
        images.forEach((img, i) => {
            ctx.drawImage(img, (canvasWidth - img.width) / 2, currentY);
            currentY += img.height + gap;
        });
    } else if (options.layout === 'grid') {
        const cols = options.columns || 2;
        // Re-run logic to draw.
        // We need to track rows again.
        // Wait, we can iterate images and just track position?
        // Need row heights calculated previously.

        // Let's re-use simple logic:
        // Iterate rows.
        let rowY = 0;

        // Pre-calculate row heights again (inefficient but safe) or store?
        // Let's simple-loop.

        for (let i = 0; i < images.length; i += cols) {
            const rowImgs = images.slice(i, i + cols);
            const rowHeight = Math.max(...rowImgs.map(img => img.height));

            let rowX = 0;
            // Center the row content? Or Left align?
            // Left align for grid usually.

            // Check if we want to center the whole row block in canvas?
            // Let's simple left align.

            rowImgs.forEach((img, j) => {
                // Align vertically in row? Center.
                const yOffset = (rowHeight - img.height) / 2;
                ctx.drawImage(img, rowX, rowY + yOffset);
                rowX += img.width + gap;
            });

            rowY += rowHeight + gap;
        }
    }

    return new Promise((resolve) => {
        canvas.toBlob((blob) => resolve(blob), format, 0.95);
    });
}
