import { PDFDocument, PageSizes } from 'pdf-lib';
import { createImage } from './cropUtils';

export interface ImageToPdfOptions {
    pageSize: 'a4' | 'letter' | 'fit';
    orientation: 'portrait' | 'landscape';
    margin: number; // px
}

export async function convertImagesToPdf(
    imageSources: string[],
    options: ImageToPdfOptions
): Promise<Blob | null> {
    if (imageSources.length === 0) return null;

    const pdfDoc = await PDFDocument.create();

    for (const src of imageSources) {
        // Load image to get dimensions
        // Note: pdf-lib needs ArrayBuffer or base64. 
        // Our 'src' is blob URL. fetch it.
        const imageBytes = await fetch(src).then(res => res.arrayBuffer());

        let image;
        const contentType = await fetch(src).then(r => r.headers.get('content-type'));

        if (contentType === 'image/png') {
            image = await pdfDoc.embedPng(imageBytes);
        } else {
            // Assume JPEG for everything else (or let embedJpg try)
            // If it's not JPEG/PNG, we might need intermediate canvas conversion.
            // For now assume logic input is filtered.
            try {
                image = await pdfDoc.embedJpg(imageBytes);
            } catch (e) {
                // Fallback: Try PNG if JPG failed, or re-encode via canvas?
                // Re-encoding via canvas is safest if format is unknown.
                const img = await createImage(src);
                const canvas = document.createElement('canvas');
                canvas.width = img.width;
                canvas.height = img.height;
                const ctx = canvas.getContext('2d');
                if (ctx) {
                    ctx.drawImage(img, 0, 0);
                    const pngBlob = await new Promise<Blob>(r => canvas.toBlob(b => r(b!), 'image/png'));
                    const pngBytes = await pngBlob.arrayBuffer();
                    image = await pdfDoc.embedPng(pngBytes);
                } else {
                    continue;
                }
            }
        }

        if (!image) continue;

        let pageWidth, pageHeight;

        if (options.pageSize === 'fit') {
            pageWidth = image.width + (options.margin * 2);
            pageHeight = image.height + (options.margin * 2);
        } else if (options.pageSize === 'a4') {
            pageWidth = PageSizes.A4[0];
            pageHeight = PageSizes.A4[1];
        } else {
            pageWidth = PageSizes.Letter[0];
            pageHeight = PageSizes.Letter[1];
        }

        if (options.orientation === 'landscape' && options.pageSize !== 'fit') {
            [pageWidth, pageHeight] = [pageHeight, pageWidth];
        }

        const page = pdfDoc.addPage([pageWidth, pageHeight]);

        // Calculate fit dimensions
        const maxWidth = pageWidth - (options.margin * 2);
        const maxHeight = pageHeight - (options.margin * 2);

        const imgDims = image.scaleToFit(maxWidth, maxHeight);

        // Center image
        const x = (pageWidth - imgDims.width) / 2;
        const y = (pageHeight - imgDims.height) / 2;

        page.drawImage(image, {
            x,
            y,
            width: imgDims.width,
            height: imgDims.height,
        });
    }

    const pdfBytes = await pdfDoc.save();
    return new Blob([pdfBytes as any], { type: 'application/pdf' });
}
