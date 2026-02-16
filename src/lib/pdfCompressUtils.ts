import { PDFDocument } from 'pdf-lib';

export interface CompressPdfOptions {
    quality: number; // 0.1 to 1.0 (JPEG quality)
    scale: number; // 1.0 = original resolution, 0.5 = half resolution
}

export async function compressPdf(
    pdfUrl: string,
    options: CompressPdfOptions = { quality: 0.7, scale: 1.0 },
    onProgress?: (current: number, total: number) => void
): Promise<Blob | null> {

    // Dynamic import to avoid SSR issues
    const pdfjsLib = await import('pdfjs-dist');
    if (typeof window !== 'undefined' && !pdfjsLib.GlobalWorkerOptions.workerSrc) {
        pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;
    }

    const loadingTask = pdfjsLib.getDocument(pdfUrl);
    const srcPdf = await loadingTask.promise;
    const totalPages = srcPdf.numPages;

    const newPdfDoc = await PDFDocument.create();

    for (let i = 1; i <= totalPages; i++) {
        const page = await srcPdf.getPage(i);
        const viewport = page.getViewport({ scale: options.scale * 1.5 }); // Base scale * 1.5 for better starting quality before compression

        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.height = viewport.height;
        canvas.width = viewport.width;

        if (context) {
            await page.render({
                canvasContext: context,
                viewport: viewport,
                intent: 'print'
            } as any).promise;

            // Compress as JPEG
            const jpgBlob = await new Promise<Blob | null>(resolve =>
                canvas.toBlob(resolve, 'image/jpeg', options.quality)
            );

            if (jpgBlob) {
                const jpgBytes = await jpgBlob.arrayBuffer();
                const jpgImage = await newPdfDoc.embedJpg(jpgBytes);

                const newPage = newPdfDoc.addPage([viewport.width, viewport.height]);
                newPage.drawImage(jpgImage, {
                    x: 0,
                    y: 0,
                    width: viewport.width,
                    height: viewport.height,
                });
            }
        }

        if (onProgress) onProgress(i, totalPages);
    }

    const pdfBytes = await newPdfDoc.save();
    return new Blob([pdfBytes as any], { type: 'application/pdf' });
}
