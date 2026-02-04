"use client";
import React, { useState, useEffect } from 'react';

type UnitCategory = 'Length' | 'Weight' | 'Temperature' | 'Area' | 'Volume';

const unitsData: Record<UnitCategory, Record<string, number | ((val: number, toBase: boolean) => number)>> = {
  Length: {
    'Meters (m)': 1,
    'Kilometers (km)': 1000,
    'Centimeters (cm)': 0.01,
    'Millimeters (mm)': 0.001,
    'Miles (mi)': 1609.34,
    'Yards (yd)': 0.9144,
    'Feet (ft)': 0.3048,
    'Inches (in)': 0.0254,
  },
  Weight: {
    'Kilograms (kg)': 1,
    'Grams (g)': 0.001,
    'Milligrams (mg)': 0.000001,
    'Pounds (lb)': 0.453592,
    'Ounces (oz)': 0.0283495,
  },
  Temperature: {
    'Celsius (°C)': (val: number, toBase: boolean) => toBase ? val : val, // Base is Celsius
    'Fahrenheit (°F)': (val: number, toBase: boolean) => toBase ? (val - 32) * 5 / 9 : (val * 9 / 5) + 32,
    'Kelvin (K)': (val: number, toBase: boolean) => toBase ? val - 273.15 : val + 273.15,
  },
  Area: {
    'Square Meters (m²)': 1,
    'Square Kilometers (km²)': 1000000,
    'Square Miles (mi²)': 2589988.11,
    'Acres (ac)': 4046.86,
    'Hectares (ha)': 10000,
  },
  Volume: {
    'Liters (l)': 1,
    'Milliliters (ml)': 0.001,
    'Cubic Meters (m³)': 1000,
    'Gallons (US)': 3.78541,
    'Quarts (US)': 0.946353,
  }
};

export function UnitConverter() {
  const [category, setCategory] = useState<UnitCategory>('Length');
  const [inputValue, setInputValue] = useState<number>(1);
  const [outputValue, setOutputValue] = useState<number>(0);
  const [fromUnit, setFromUnit] = useState<string>('Meters (m)');
  const [toUnit, setToUnit] = useState<string>('Feet (ft)');

  useEffect(() => {
    const fromUnits = Object.keys(unitsData[category]);
    setFromUnit(fromUnits[0]);
    setToUnit(fromUnits[1] || fromUnits[0]);
  }, [category]);

  const convert = () => {
    const currentCategoryData = unitsData[category];
    const fromFactor = currentCategoryData[fromUnit];
    const toFactor = currentCategoryData[toUnit];

    let baseValue: number;

    // Convert to Base
    if (typeof fromFactor === 'function') {
      baseValue = fromFactor(inputValue, true);
    } else {
      baseValue = inputValue * fromFactor;
    }

    // Convert from Base to Target
    let result: number;
    if (typeof toFactor === 'function') {
      result = toFactor(baseValue, false);
    } else {
      result = baseValue / toFactor;
    }

    setOutputValue(Number(result.toFixed(6)));
  };

  useEffect(() => {
    convert();
  }, [inputValue, fromUnit, toUnit, category]);

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-fade-in">
       {/* Category Tabs */}
       <div className="flex flex-wrap justify-center gap-3">
          {Object.keys(unitsData).map((cat) => (
             <button
                key={cat}
                onClick={() => setCategory(cat as UnitCategory)}
                className={`px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all border ${category === cat ? 'bg-primary text-background border-primary shadow-lg shadow-primary/20 scale-105' : 'bg-card border-card-border text-text-muted hover:text-foreground'}`}
             >
                {cat}
             </button>
          ))}
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 relative">
          {/* From Panel */}
          <div className="bg-card p-10 rounded-[40px] border border-card-border space-y-8 shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 p-6 opacity-10 font-black text-8xl pointer-events-none">IN</div>
             <div className="space-y-4">
                <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">From</label>
                <select 
                   value={fromUnit} 
                   onChange={(e) => setFromUnit(e.target.value)}
                   className="w-full bg-background border border-card-border/50 p-4 rounded-3xl focus:border-primary outline-none font-bold text-lg appearance-none cursor-pointer hover:bg-white/5 transition-all shadow-inner"
                >
                   {Object.keys(unitsData[category]).map(u => <option key={u} value={u}>{u}</option>)}
                </select>
                <input 
                   type="number" 
                   value={inputValue} 
                   onChange={(e) => setInputValue(Number(e.target.value))}
                   className="w-full bg-transparent border-b-2 border-primary/20 py-4 focus:border-primary outline-none font-black text-5xl transition-all placeholder:opacity-20"
                   placeholder="0"
                />
             </div>
          </div>

          {/* Swap Button (Desktop) */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
              <button 
                 onClick={() => {
                    const tempUnit = fromUnit;
                    const tempValue = inputValue;
                    setFromUnit(toUnit);
                    setToUnit(tempUnit);
                    setInputValue(outputValue);
                 }}
                 className="p-4 rounded-full bg-primary text-background border-4 border-background shadow-2xl hover:rotate-180 transition-all duration-500 hover:scale-110"
              >
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m18 8 4 4-4 4M2 12h20M6 8l-4 4 4 4"/></svg>
              </button>
          </div>

          {/* To Panel */}
          <div className="bg-primary/5 backdrop-blur-sm p-10 rounded-[40px] border border-primary/20 space-y-8 shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 p-6 opacity-10 font-black text-8xl pointer-events-none text-primary">OUT</div>
             <div className="space-y-4">
                <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">To</label>
                <select 
                   value={toUnit} 
                   onChange={(e) => setToUnit(e.target.value)}
                   className="w-full bg-background/50 border border-primary/20 p-4 rounded-3xl focus:border-primary outline-none font-bold text-lg appearance-none cursor-pointer hover:bg-primary/10 transition-all shadow-inner"
                >
                   {Object.keys(unitsData[category]).map(u => <option key={u} value={u}>{u}</option>)}
                </select>
                <div className="py-4 font-black text-5xl text-foreground break-all tracking-tight drop-shadow-sm">
                   {outputValue}
                </div>
                <div className="text-xs font-bold text-text-muted/60 uppercase tracking-widest">Result</div>
             </div>
          </div>
       </div>

       {/* Quick Info / Common Conversions */}
       <div className="bg-card/20 rounded-[32px] border border-card-border p-8 flex flex-wrap justify-center gap-12 border-dashed">
           <div className="text-center">
              <span className="text-xs font-black text-primary/50 uppercase tracking-widest block mb-1">Precision</span>
              <span className="font-bold text-lg">6 Decimal Places</span>
           </div>
           <div className="text-center">
              <span className="text-xs font-black text-primary/50 uppercase tracking-widest block mb-1">Standard</span>
              <span className="font-bold text-lg">Metric & Imperial</span>
           </div>
           <div className="text-center">
              <span className="text-xs font-black text-primary/50 uppercase tracking-widest block mb-1">Mode</span>
              <span className="font-bold text-lg">Instant Conversion</span>
           </div>
       </div>
    </div>
  );
}
