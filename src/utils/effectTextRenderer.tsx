import React from 'react';

export function renderEffectText(text: string, className = '') {
  if (!text) return null;
  const lines = text.split('\n');
  return (
    <div className={`space-y-0.5 ${className}`}>
      {lines.map((line, lineIdx) => {
        const colonIdx = line.indexOf(':');
        if (colonIdx === -1) {
          return <div key={lineIdx}>{line}</div>;
        }
        const abilityPart = line.slice(0, colonIdx).trim();
        const tweakPart = line.slice(colonIdx + 1).trim();
        return (
          <div key={lineIdx} className="flex items-center justify-center gap-1 flex-wrap">
            <span className="font-display font-semibold sm:font-bold text-amber-200 tracking-wide">
              {abilityPart}
            </span>
            <span className="text-amber-400/80 font-bold">:</span>
            <span className="text-[#f5efe2] font-normal tracking-normal">
              {tweakPart}
            </span>
          </div>
        );
      })}
    </div>
  );
}
