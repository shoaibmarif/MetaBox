import React from 'react';

interface SliderProps {
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  label?: string;
  formatValue?: (val: number) => string;
}

export function Slider({ value, min, max, step = 1, onChange, label, formatValue }: SliderProps) {
  return (
    <div className="flex flex-col gap-3 w-full group">
      {label && (
        <div className="flex justify-between items-center px-1">
            <label className="text-xs font-bold text-text-muted uppercase tracking-widest">{label}</label>
            <span className="text-sm font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20 min-w-[3rem] text-center shadow-sm">
                {formatValue ? formatValue(value) : value}
            </span>
        </div>
      )}
      <div className="relative flex items-center h-6">
        <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(parseFloat(e.target.value))}
            className="w-full h-1.5 bg-background border border-card-border/50 rounded-full appearance-none cursor-pointer accent-primary group-hover:accent-primary-hover focus:outline-none transition-all"
            style={{
                background: `linear-gradient(to right, var(--primary) 0%, var(--primary) ${((value - min) / (max - min)) * 100}%, var(--background) ${((value - min) / (max - min)) * 100}%, var(--background) 100%)`
            }}
        />
      </div>
    </div>
  );
}
