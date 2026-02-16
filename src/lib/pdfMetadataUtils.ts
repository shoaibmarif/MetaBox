import { PDFDocument } from 'pdf-lib';

export interface PdfMetadata {
    title?: string;
    author?: string;
    subject?: string;
    keywords?: string; // Comma separated
    creator?: string;
    producer?: string;
    creationDate?: Date;
    modificationDate?: Date;
}

export async function readPdfMetadata(file: File): Promise<PdfMetadata | null> {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const pdfDoc = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });

        return {
            title: pdfDoc.getTitle(),
            author: pdfDoc.getAuthor(),
            subject: pdfDoc.getSubject(),
            keywords: pdfDoc.getKeywords(),
            creator: pdfDoc.getCreator(),
            producer: pdfDoc.getProducer(),
            creationDate: pdfDoc.getCreationDate(),
            modificationDate: pdfDoc.getModificationDate(),
        };
    } catch (e) {
        console.error("Failed to read metadata", e);
        return null;
    }
}

export async function updatePdfMetadata(
    file: File,
    metadata: PdfMetadata
): Promise<Blob | null> {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const pdfDoc = await PDFDocument.load(arrayBuffer);

        if (metadata.title !== undefined) pdfDoc.setTitle(metadata.title);
        if (metadata.author !== undefined) pdfDoc.setAuthor(metadata.author);
        if (metadata.subject !== undefined) pdfDoc.setSubject(metadata.subject);
        if (metadata.keywords !== undefined) {
            // pdf-lib expects an array of strings for keywords? No, usually a string?
            // Actually pdf-lib `setKeywords` takes `keywords: string[]`.
            // But `getKeywords` returns string? Let's verify.
            // Documentation says `setKeywords(keywords: string[])`.
            // Input metadata.keywords is string (comma separated).
            const keywordsArray = metadata.keywords
                ? metadata.keywords.split(',').map(k => k.trim()).filter(k => k)
                : [];
            pdfDoc.setKeywords(keywordsArray);
        }
        if (metadata.creator !== undefined) pdfDoc.setCreator(metadata.creator);
        if (metadata.producer !== undefined) pdfDoc.setProducer(metadata.producer);

        pdfDoc.setModificationDate(new Date());

        const pdfBytes = await pdfDoc.save();
        return new Blob([pdfBytes as any], { type: 'application/pdf' });
    } catch (e) {
        console.error("Failed to update metadata", e);
        return null;
    }
}
