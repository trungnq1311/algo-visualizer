"use client";

import { useState } from "react";
import { Shuffle, ArrowDownUp, ArrowRightLeft, Copy } from "lucide-react";

interface PlaygroundProps {
  onApply: (data: string) => void;
  disabled?: boolean;
}

export function Playground({ onApply, disabled = false }: PlaygroundProps) {
  const [customData, setCustomData] = useState("");

  const presets = [
    { label: "Random", icon: Shuffle, data: "5,3,8,1,9,2,7,4,6" },
    { label: "Nearly Sorted", icon: ArrowDownUp, data: "1,2,3,5,4,6,7,8,9" },
    { label: "Reversed", icon: ArrowRightLeft, data: "9,8,7,6,5,4,3,2,1" },
    { label: "Duplicates", icon: Copy, data: "3,1,4,1,5,9,2,6,5,3,5" },
  ];

  const handleApply = () => {
    if (customData.trim()) {
      onApply(customData);
    }
  };

  return (
    <div className="p-4 rounded-lg" style={{ background: "rgba(30,41,59,0.05)", border: "1px solid rgba(30,41,59,0.1)" }}>
      <div className="text-sm font-medium mb-3" style={{ color: "rgba(30,41,59,0.7)" }}>
        Playground
      </div>
      
      <div className="flex gap-2 mb-3">
        <input
          type="text"
          value={customData}
          onChange={(e) => setCustomData(e.target.value)}
          placeholder="e.g., 5,3,8,1,9"
          disabled={disabled}
          className="flex-1 px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          style={{ 
            background: "var(--background)",
            borderColor: "rgba(30,41,59,0.2)",
            color: "var(--foreground)"
          }}
        />
        <button
          onClick={handleApply}
          disabled={disabled || !customData.trim()}
          className="px-4 py-2 text-sm font-medium text-white rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
          style={{ background: "var(--primary)" }}
        >
          Apply
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {presets.map((preset) => (
          <button
            key={preset.label}
            onClick={() => {
              setCustomData(preset.data);
              onApply(preset.data);
            }}
            disabled={disabled}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
            style={{ 
              background: "rgba(30,41,59,0.1)", 
              color: "rgba(30,41,59,0.7)" 
            }}
          >
            <preset.icon size={12} />
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  );
}