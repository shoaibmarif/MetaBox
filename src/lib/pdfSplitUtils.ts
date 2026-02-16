import { PDFDocument } from 'pdf-lib';
import JSZip from 'jszip';

export async function getPageCount(pdfSrc: string): Promise<number> {
    const bytes = await fetch(pdfSrc).then(res => res.arrayBuffer());
    const pdf = await PDFDocument.load(bytes);
    return pdf.getPageCount();
}

export async function extractPages(pdfSrc: string, pageIndices: number[]): Promise<Blob | null> {
    const bytes = await fetch(pdfSrc).then(res => res.arrayBuffer());
    const srcPdf = await PDFDocument.load(bytes);
    const newPdf = await PDFDocument.create();

    // Validate indices
    const count = srcPdf.getPageCount();
    const validIndices = pageIndices.filter(i => i >= 0 && i < count);

    if (validIndices.length === 0) return null;

    const copiedPages = await newPdf.copyPages(srcPdf, validIndices);
    copiedPages.forEach(page => newPdf.addPage(page));

    const pdfBytes = await newPdf.save();
    return new Blob([pdfBytes as any], { type: 'application/pdf' });
}

export async function splitAllPages(pdfSrc: string): Promise<Blob | null> {
    const bytes = await fetch(pdfSrc).then(res => res.arrayBuffer());
    const srcPdf = await PDFDocument.load(bytes);
    const count = srcPdf.getPageCount();

    const zip = new JSZip();

    for (let i = 0; i < count; i++) {
        const newPdf = await PDFDocument.create();
        const [page] = await newPdf.copyPages(srcPdf, [i]);
        newPdf.addPage(page);
        const pdfBytes = await newPdf.save();
        zip.file(`page-${i + 1}.pdf`, pdfBytes);
    }

    return await zip.generateAsync({ type: 'blob' });
}
