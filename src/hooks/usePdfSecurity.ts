import { useState } from 'react';
import { protectPdf, unlockPdf, PdfSecurityOptions } from '../lib/pdfSecurityUtils';

interface UsePdfSecurityReturn {
    file: File | null;
    loadFile: (file: File) => void;
    mode: 'protect' | 'unlock';
    setMode: (mode: 'protect' | 'unlock') => void;
    // Protect State
    password: string;
    setPassword: (pwd: string) => void;
    result: Blob | null;
    setResult: (result: Blob | null) => void;
    isProcessing: boolean;
    process: () => Promise<void>;
    clear: () => void;
}

export function usePdfSecurity(): UsePdfSecurityReturn {
    const [file, setFile] = useState<File | null>(null);
    const [fileUrl, setFileUrl] = useState<string | null>(null);
    const [mode, setMode] = useState<'protect' | 'unlock'>('protect');
    const [password, setPassword] = useState('');
    const [result, setResult] = useState<Blob | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    const loadFile = (inputFile: File) => {
        setFile(inputFile);
        const url = URL.createObjectURL(inputFile);
        setFileUrl(url);
        setResult(null);
        setPassword('');
    };

    const process = async () => {
        if (!file) return;
        setIsProcessing(true);
        try {
            if (mode === 'protect') {
                if (!fileUrl) return;
                const options: PdfSecurityOptions = {
                    userPassword: password,
                    // Default permissions for now
                    permissions: {
                        printing: 'highResolution',
                        modifying: false, // Secure by default?
                        copying: false,
                    }
                };
                const protectedBlob = await protectPdf(fileUrl, options);
                setResult(protectedBlob);
            } else {
                // Unlock
                const unlockedBlob = await unlockPdf(file, password);
                if (unlockedBlob) {
                    setResult(unlockedBlob);
                } else {
                    alert("Incorrect password or failed to unlock.");
                }
            }
        } catch (e) {
            console.error("Security operation failed", e);
        } finally {
            setIsProcessing(false);
        }
    };

    const clear = () => {
        if (fileUrl) URL.revokeObjectURL(fileUrl);
        setFile(null);
        setFileUrl(null);
        setResult(null);
        setPassword('');
        setIsProcessing(false);
    };

    return {
        file,
        loadFile,
        mode,
        setMode,
        password,
        setPassword,
        result,
        setResult,
        isProcessing,
        process,
        clear
    };
}
