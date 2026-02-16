import { useState, useRef, useEffect } from 'react';
import { extractPalette, PaletteResult } from '../lib/colorUtils';

interface UseColorToolsReturn {
    file: File | null;
    imageSrc: string | null;
    loadFile: (file: File) => void;
    palette: PaletteResult | null;
    pickedColor: string | null;
    setPickedColor: (color: string | null) => void;
    isProcessing: boolean;
    clear: () => void;
}

export function useColorTools(): UseColorToolsReturn {
    const [file, setFile] = useState<File | null>(null);
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const [palette, setPalette] = useState<PaletteResult | null>(null);
    const [pickedColor, setPickedColor] = useState<string | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    const loadFile = (newFile: File) => {
        setFile(newFile);
        const url = URL.createObjectURL(newFile);
        setImageSrc(url);

        // Auto extract palette
        setIsProcessing(true);
        extractPalette(url).then(res => {
            setPalette(res);
            setIsProcessing(false);
        }).catch(e => {
            console.error(e);
            setIsProcessing(false);
        });
    };

    const clear = () => {
        if (imageSrc) URL.revokeObjectURL(imageSrc);
        setFile(null);
        setImageSrc(null);
        setPalette(null);
        setPickedColor(null);
        setIsProcessing(false);
    };

    return {
        file,
        imageSrc,
        loadFile,
        palette,
        pickedColor,
        setPickedColor,
        isProcessing,
        clear
    };
}
