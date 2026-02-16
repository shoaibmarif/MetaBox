import { createImage } from './cropUtils';

// ICO Header: Reserved (2 bytes), Type (2 bytes, 1=ICO), Count (2 bytes)
// Directory Entry (16 bytes): Width, Height, Colors, Reserved, Planes, BPP, Size (4 bytes), Offset (4 bytes)

export async function generateIco(imageSrc: string): Promise<Blob | null> {
    const sizes = [16, 32, 48]; // Standard small sizes for ICO
    const img = await createImage(imageSrc);

    // 1. Generate PNG Blobs for each size
    const blobs: Blob[] = [];
    for (const size of sizes) {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) continue;
        ctx.drawImage(img, 0, 0, size, size);
        const blob = await new Promise<Blob>((resolve) => canvas.toBlob(b => resolve(b!), 'image/png'));
        blobs.push(blob);
    }

    if (blobs.length === 0) return null;

    // 2. Construct ICO file
    // Header (6 bytes)
    const count = blobs.length;
    const header = new Uint8Array(6);
    const view = new DataView(header.buffer);
    view.setUint16(0, 0, true); // Reserved
    view.setUint16(2, 1, true); // Type 1 = ICO
    view.setUint16(4, count, true);

    // Directory + Data
    const directorySize = 16 * count;
    let offset = 6 + directorySize;

    const directory = new Uint8Array(directorySize);
    const dirView = new DataView(directory.buffer);

    const imageParts: Blob[] = [];

    for (let i = 0; i < count; i++) {
        const blob = blobs[i];
        const size = sizes[i];
        const width = size >= 256 ? 0 : size;
        const height = size >= 256 ? 0 : size;

        // Write Directory Entry
        const base = i * 16;
        dirView.setUint8(base + 0, width);
        dirView.setUint8(base + 1, height);
        dirView.setUint8(base + 2, 0); // Palette color count (0 if >=8bpp)
        dirView.setUint8(base + 3, 0); // Reserved
        dirView.setUint16(base + 4, 1, true); // Planes
        dirView.setUint16(base + 6, 32, true); // BPP
        dirView.setUint32(base + 8, blob.size, true); // Size
        dirView.setUint32(base + 12, offset, true); // Offset

        offset += blob.size;
        imageParts.push(blob);
    }

    return new Blob([header, directory, ...imageParts], { type: 'image/x-icon' });
}
