import { useState } from 'react';
import { getPageCount, extractPages, splitAllPages } from '../lib/pdfSplitUtils';

interface UsePdfSplitterReturn {
    file: File | null;
    loadFile: (file: File) => void;
    pageCount: number;
    mode: 'all' | 'range';
    setMode: (mode: 'all' | 'range') => void;
    range: string;
    setRange: (range: string) => void;
    result: Blob | null; // Can be PDF or ZIP
    setResult: (result: Blob | null) => void;
    isProcessing: boolean;
    split: () => Promise<void>;
    clear: () => void;
}

export function usePdfSplitter(): UsePdfSplitterReturn {
    const [file, setFile] = useState<File | null>(null);
    const [fileUrl, setFileUrl] = useState<string | null>(null);
    const [pageCount, setPageCount] = useState(0);
    const [mode, setMode] = useState<'all' | 'range'>('all');
    const [range, setRange] = useState('');
    const [result, setResult] = useState<Blob | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    const loadFile = async (inputFile: File) => {
        setFile(inputFile);
        const url = URL.createObjectURL(inputFile);
        setFileUrl(url);
        setIsProcessing(true);
        try {
            const count = await getPageCount(url);
            setPageCount(count);
            setRange(`1-${count}`); // Default range
        } catch (e) {
            console.error("Failed to load PDF", e);
            setPageCount(0);
        } finally {
            setIsProcessing(false);
        }
        setResult(null);
    };

    const parseRange = (rangeStr: string, max: number): number[] => {
        // Parse "1, 3-5, 8" into [0, 2, 3, 4, 7]
        const pages = new Set<number>();
        const parts = rangeStr.split(',').map(p => p.trim());

        for (const part of parts) {
            if (part.includes('-')) {
                const [start, end] = part.split('-').map(Number);
                if (!isNaN(start) && !isNaN(end)) {
                    for (let i = start; i <= end; i++) {
                        if (i >= 1 && i <= max) pages.add(i - 1);
                    }
                }
            } else {
                const num = Number(part);
                if (!isNaN(num) && num >= 1 && num <= max) {
                    pages.add(num - 1);
                }
            }
        }
        return Array.from(pages).sort((a, b) => a - b);
    };

    const split = async () => {
        if (!fileUrl) return;
        setIsProcessing(true);
        try {
            if (mode === 'all') {
                const zipBlob = await splitAllPages(fileUrl);
                setResult(zipBlob);
            } else {
                const indices = parseRange(range, pageCount);
                if (indices.length === 0) {
                    alert("Invalid range");
                    return;
                }
                // extractPages returns one PDF with selected pages
                const pdfBlob = await extractPages(fileUrl, indices);
                setResult(pdfBlob);
            }
        } catch (e) {
            console.error("Split failed", e);
        } finally {
            setIsProcessing(false);
        }
    };

    const clear = () => {
        if (fileUrl) URL.revokeObjectURL(fileUrl);
        setFile(null);
        setFileUrl(null);
        setPageCount(0);
        setResult(null);
        setIsProcessing(false);
    };

    return {
        file,
        loadFile,
        pageCount,
        mode,
        setMode,
        range,
        setRange,
        result,
        setResult,
        isProcessing,
        split,
        clear
    };
}
