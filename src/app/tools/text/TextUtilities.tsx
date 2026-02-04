"use client";
import React, { useState } from 'react';
import { Button } from '@/components/Button';
import clsx from 'clsx';

const TABS = [
  { id: 'lorem', label: 'Lorem Ipsum' },
  { id: 'json', label: 'JSON Formatter' },
  { id: 'case', label: 'Case Converter' },
  { id: 'b64', label: 'Base64 Text' },
];

export function TextUtilities() {
  const [activeTab, setActiveTab] = useState('lorem');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [paragraphs, setParagraphs] = useState(3);

  const generateLorem = () => {
    const text = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";
    setOutput(Array(paragraphs).fill(text).join('\n\n'));
  };

  const formatJson = () => {
    try {
      const obj = JSON.parse(input);
      setOutput(JSON.stringify(obj, null, 2));
    } catch (e) {
      setOutput("Invalid JSON input");
    }
  };

  const convertCase = (type: 'upper' | 'lower' | 'title') => {
    if (type === 'upper') setOutput(input.toUpperCase());
    else if (type === 'lower') setOutput(input.toLowerCase());
    else setOutput(input.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()));
  };

  const handleBase64 = (type: 'encode' | 'decode') => {
    try {
      if (type === 'encode') setOutput(btoa(input));
      else setOutput(atob(input));
    } catch (e) {
      setOutput("Error in Base64 operation");
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
      <div className="bg-card rounded-[40px] border border-card-border shadow-2xl overflow-hidden">
        <div className="flex border-b border-card-border bg-background/50">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setOutput(''); setInput(''); }}
              className={clsx(
                "flex-1 py-5 text-[10px] font-black uppercase tracking-widest transition-all border-b-2",
                activeTab === tab.id ? "border-primary text-primary bg-primary/5" : "border-transparent text-text-muted hover:text-foreground"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-10 space-y-8">
          {activeTab === 'lorem' && (
            <div className="space-y-6">
              <div className="flex items-center gap-6 bg-background p-6 rounded-2xl border border-card-border">
                <label className="text-xs font-bold">Paragraphs:</label>
                <input 
                  type="range" min="1" max="10" 
                  value={paragraphs} 
                  onChange={(e) => setParagraphs(parseInt(e.target.value))}
                  className="flex-1 accent-primary"
                />
                <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-xs font-black text-primary">{paragraphs}</span>
                <Button onClick={generateLorem} variant="primary">Generate</Button>
              </div>
            </div>
          )}

          {(activeTab === 'json' || activeTab === 'case' || activeTab === 'b64') && (
            <div className="space-y-4">
              <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Input Text</label>
              <textarea 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="w-full h-40 bg-background border border-card-border rounded-3xl p-6 text-sm focus:ring-2 focus:ring-primary/20 outline-none resize-none font-mono"
                placeholder="Paste your text here..."
              />
              <div className="flex gap-3">
                {activeTab === 'json' && <Button onClick={formatJson} className="flex-1">Format JSON</Button>}
                {activeTab === 'case' && (
                  <>
                    <Button onClick={() => convertCase('upper')} className="flex-1">UPPERCASE</Button>
                    <Button onClick={() => convertCase('lower')} className="flex-1">lowercase</Button>
                    <Button onClick={() => convertCase('title')} className="flex-1">Title Case</Button>
                  </>
                )}
                {activeTab === 'b64' && (
                  <>
                    <Button onClick={() => handleBase64('encode')} className="flex-1">Encode</Button>
                    <Button onClick={() => handleBase64('decode')} className="flex-1">Decode</Button>
                  </>
                )}
              </div>
            </div>
          )}

          {output && (
            <div className="space-y-4 animate-slide-up">
              <div className="flex items-center justify-between ml-1">
                <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Result</label>
                <button onClick={copyToClipboard} className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline flex items-center gap-2">
                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                   Copy Result
                </button>
              </div>
              <textarea 
                readOnly
                value={output}
                className="w-full h-60 bg-background/50 border border-primary/20 rounded-3xl p-6 text-sm outline-none resize-none font-mono text-foreground"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
