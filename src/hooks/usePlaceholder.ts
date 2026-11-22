import { useState, useEffect, useCallback } from 'react';

export interface PlaceholderConfig {
    width: number;
    height: number;
    text: string;
    bgColor: string;
    textColor: string;
    fontSize: number;
    fontFamily: string;
}

interface UsePlaceholderReturn {
    config: PlaceholderConfig;
    setConfig: React.Dispatch<React.SetStateAction<PlaceholderConfig>>;
    imageUrl: string | null;
    isGenerating: boolean;
}

export function usePlaceholder(): UsePlaceholderReturn {
    const [config, setConfig] = useState<PlaceholderConfig>({
        width: 600,
        height: 400,
        text: '600x400',
        bgColor: '#cccccc',
        textColor: '#969696',
        fontSize: 48,
        fontFamily: 'Arial, sans-serif'
    });

    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);

    const generatePlaceholder = useCallback(() => {
        const canvas = document.createElement('canvas');
        canvas.width = config.width;
        canvas.height = config.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Background
        ctx.fillStyle = config.bgColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Text
        ctx.fillStyle = config.textColor;
        ctx.font = `bold ${config.fontSize}px ${config.fontFamily}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        const text = config.text || `${config.width}x${config.height}`;
        ctx.fillText(text, canvas.width / 2, canvas.height / 2);

        // Export
        const url = canvas.toDataURL('image/png');
        setImageUrl(url);
        setIsGenerating(false);
    }, [config]);

    useEffect(() => {
        setIsGenerating(true);
        const timer = setTimeout(() => {
            generatePlaceholder();
        }, 300); // Debounce

        return () => clearTimeout(timer);
    }, [generatePlaceholder]);

    return {
        config,
        setConfig,
        imageUrl,
        isGenerating
    };
}
