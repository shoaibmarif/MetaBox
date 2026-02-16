import { PDFDocument } from 'pdf-lib';

export async function mergePdfs(pdfSources: string[]): Promise<Blob | null> {
    if (pdfSources.length === 0) return null;

    const mergedPdf = await PDFDocument.create();

    for (const src of pdfSources) {
        // Fetch the PDF blob
        const existingPdfBytes = await fetch(src).then(res => res.arrayBuffer());

        // Load the PDF
        const pdf = await PDFDocument.load(existingPdfBytes);

        // Copy all pages
        const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());

        // Add pages to merged PDF
        copiedPages.forEach((page) => mergedPdf.addPage(page));
    }

    const pdfBytes = await mergedPdf.save();
    return new Blob([pdfBytes as any], { type: 'application/pdf' });
}
