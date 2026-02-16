import { PDFDocument } from 'pdf-lib';

export interface PdfSecurityOptions {
    userPassword?: string; // Required to open
    ownerPassword?: string; // Required to change permissions
    permissions?: {
        printing?: 'highResolution' | 'lowResolution' | 'none';
        modifying?: boolean;
        copying?: boolean;
        annotating?: boolean;
        fillingForms?: boolean;
        accessibility?: boolean;
        documentAssembly?: boolean;
    };
}

export async function protectPdf(
    pdfUrl: string,
    options: PdfSecurityOptions
): Promise<Blob | null> {
    const existingPdfBytes = await fetch(pdfUrl).then(res => res.arrayBuffer());

    const pdfDoc = await PDFDocument.load(existingPdfBytes);

    // Apply encryption
    (pdfDoc as any).encrypt({
        userPassword: options.userPassword || '',
        ownerPassword: options.ownerPassword || options.userPassword || '',
        permissions: {
            printing: options.permissions?.printing || 'highResolution',
            modifying: options.permissions?.modifying ?? true,
            copying: options.permissions?.copying ?? true,
            annotating: options.permissions?.annotating ?? true,
            fillingForms: options.permissions?.fillingForms ?? true,
            contentAccessibility: options.permissions?.accessibility ?? true,
            documentAssembly: options.permissions?.documentAssembly ?? true,
        } as any,
    });

    const pdfBytes = await pdfDoc.save();
    return new Blob([pdfBytes as any], { type: 'application/pdf' });
}

// Function to check if password is correct (try to load)
export async function unlockPdf(file: File, password: string): Promise<Blob | null> {
    try {
        const arrayBuffer = await file.arrayBuffer();
        // Try to load with password. If it fails, password is wrong.
        // Note: pdf-lib returns a promise that rejects if password is wrong for encrypted docs
        const pdfDoc = await PDFDocument.load(arrayBuffer, { password } as any);

        // To "remove" security, we just save it again without encryption?
        // Actually, pdf-lib's save() doesn't preserve encryption unless re-encrypted.
        // So just loading and saving should remove it if we don't call encrypt().

        const pdfBytes = await pdfDoc.save();
        return new Blob([pdfBytes as any], { type: 'application/pdf' });
    } catch (e) {
        console.error("Unlock failed", e);
        return null; // Likely wrong password
    }
}
