import React from 'react';

const CustomTooltip = ({ active, payload, label, valueFormatter = (v) => v }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/95 backdrop-blur-sm border border-border rounded-xl p-3 shadow-soft min-w-[140px]">
        <p className="font-bold text-primary text-xs mb-2 uppercase tracking-wider">{label}</p>
        <div className="space-y-1.5">
          {payload.map((entry, i) => (
            <div key={i} className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: entry.payload.fill || entry.color }} />
                <span className="text-secondary text-[11px] font-medium">{entry.name}</span>
              </div>
              <span className="text-primary font-mono text-[11px] font-bold">
                {valueFormatter(entry.value)}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

export default CustomTooltip;
