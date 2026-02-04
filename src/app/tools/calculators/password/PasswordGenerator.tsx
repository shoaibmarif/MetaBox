"use client";
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/Button';

export function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [useUppercase, setUseUppercase] = useState(true);
  const [useLowercase, setUseLowercase] = useState(true);
  const [useNumbers, setUseNumbers] = useState(true);
  const [useSymbols, setUseSymbols] = useState(true);
  const [password, setPassword] = useState('');
  const [copied, setCopied] = useState(false);

  const generatePassword = () => {
    let charset = "";
    if (useUppercase) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (useLowercase) charset += "abcdefghijklmnopqrstuvwxyz";
    if (useNumbers) charset += "0123456789";
    if (useSymbols) charset += "!@#$%^&*()_+~`|}{[]:;?><,./-=";

    if (charset === "") {
        setPassword("Please select at least one option");
        return;
    }

    let retVal = "";
    for (let i = 0; i < length; ++i) {
      retVal += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    setPassword(retVal);
    setCopied(false);
  };

  useEffect(() => {
    generatePassword();
  }, [length, useUppercase, useLowercase, useNumbers, useSymbols]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getStrength = () => {
      if (password.length === 0) return { label: 'None', color: 'bg-card-border' };
      let poolSize = 0;
      if (useUppercase) poolSize += 26;
      if (useLowercase) poolSize += 26;
      if (useNumbers) poolSize += 10;
      if (useSymbols) poolSize += 32;

      const entropy = Math.log2(Math.pow(poolSize, length));
      
      if (entropy < 40) return { label: 'Weak', color: 'bg-danger' };
      if (entropy < 64) return { label: 'Medium', color: 'bg-yellow-500' };
      if (entropy < 80) return { label: 'Strong', color: 'bg-success' };
      return { label: 'Very Strong', color: 'bg-success shadow-[0_0_15px_rgba(240,255,195,0.4)]' };
  };

  const strength = getStrength();

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
       {/* Password Display */}
       <div className="bg-card p-2 rounded-[32px] border border-card-border shadow-2xl flex items-center gap-2 pr-4">
          <div className="flex-1 p-6 font-mono text-xl md:text-2xl break-all text-primary selection:bg-primary selection:text-background truncate">
             {password}
          </div>
          <Button 
            onClick={copyToClipboard}
            variant="primary"
            className="shrink-0 h-14 min-w-[100px]"
          >
             {copied ? 'Copied!' : 'Copy'}
          </Button>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Settings */}
          <div className="bg-card p-8 rounded-[32px] border border-card-border space-y-6">
             <div className="space-y-4">
                 <div className="flex justify-between items-center px-1">
                    <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.3em]">Length: {length}</label>
                 </div>
                 <input 
                    type="range" 
                    min={4} 
                    max={64} 
                    value={length} 
                    onChange={(e) => setLength(Number(e.target.value))}
                    className="w-full h-1.5 bg-background border border-card-border/50 rounded-full appearance-none cursor-pointer accent-primary transition-all"
                 />
             </div>

             <div className="grid grid-cols-1 gap-4">
                 {[
                    { label: 'Uppercase (A-Z)', val: useUppercase, set: setUseUppercase },
                    { label: 'Lowercase (a-z)', val: useLowercase, set: setUseLowercase },
                    { label: 'Numbers (0-9)', val: useNumbers, set: setUseNumbers },
                    { label: 'Symbols (!@#$)', val: useSymbols, set: setUseSymbols },
                 ].map(opt => (
                    <label key={opt.label} className="flex items-center justify-between p-4 rounded-2xl bg-background border border-card-border/50 cursor-pointer hover:border-primary transition-all group">
                        <span className="font-bold text-sm text-foreground/80 group-hover:text-primary">{opt.label}</span>
                        <input 
                           type="checkbox" 
                           checked={opt.val} 
                           onChange={(e) => opt.set(e.target.checked)}
                           className="w-6 h-6 rounded-lg bg-card-border border-none checked:bg-primary transition-all cursor-pointer"
                        />
                    </label>
                 ))}
             </div>
             
             <Button onClick={generatePassword} variant="secondary" className="w-full">
                 Regenerate
             </Button>
          </div>

          {/* Strength & Info */}
          <div className="space-y-6">
              <div className="bg-primary/5 border border-primary/20 p-8 rounded-[32px] flex flex-col items-center justify-center text-center space-y-4 shadow-inner h-full">
                  <div className={`w-20 h-20 rounded-full flex items-center justify-center border-4 border-background shadow-xl ${strength.color}`}>
                       <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-background"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                  </div>
                  <div className="space-y-1">
                      <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Security Strength</span>
                      <h3 className="text-3xl font-black text-foreground">{strength.label}</h3>
                  </div>
                  <p className="text-sm text-text-muted font-medium px-4">
                      Entropy based calculation. Longer passwords with diverse character sets are vastly harder to crack.
                  </p>
              </div>
          </div>
       </div>
    </div>
  );
}
