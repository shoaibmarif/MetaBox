export interface PdfPageImage {
    pageNumber: number;
    blob: Blob;
    width: number;
    height: number;
}

export async function convertPdfToImages(
    pdfUrl: string,
    onProgress?: (current: number, total: number) => void
): Promise<PdfPageImage[]> {
    const pdfjsLib = await import('pdfjs-dist');

    if (typeof window !== 'undefined' && !pdfjsLib.GlobalWorkerOptions.workerSrc) {
        pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;
    }

    const loadingTask = pdfjsLib.getDocument(pdfUrl);
    const pdf = await loadingTask.promise;
    const totalPages = pdf.numPages;
    const images: PdfPageImage[] = [];

    for (let i = 1; i <= totalPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 2.0 }); // Scale 2.0 for better quality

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

            const blob = await new Promise<Blob | null>(resolve =>
                canvas.toBlob(resolve, 'image/jpeg', 0.85) // 85% quality JPEG
            );

            if (blob) {
                images.push({
                    pageNumber: i,
                    blob,
                    width: viewport.width,
                    height: viewport.height
                });
            }
        }

        if (onProgress) onProgress(i, totalPages);
    }

    return images;
}
