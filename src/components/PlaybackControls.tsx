"use client";

import { Play, Pause, SkipBack, SkipForward, RotateCcw } from "lucide-react";

interface PlaybackControlsProps {
  currentStep: number;
  totalSteps: number;
  isPlaying: boolean;
  speed: number;
  onPlay: () => void;
  onPause: () => void;
  onNext: () => void;
  onPrev: () => void;
  onReset: () => void;
  onSpeedChange: (speed: number) => void;
  disabled?: boolean;
}

export function PlaybackControls({
  currentStep,
  totalSteps,
  isPlaying,
  speed,
  onPlay,
  onPause,
  onNext,
  onPrev,
  onReset,
  onSpeedChange,
  disabled = false,
}: PlaybackControlsProps) {
  const speedOptions = [
    { value: 0.5, label: "0.5x" },
    { value: 1, label: "1x" },
    { value: 2, label: "2x" },
    { value: 4, label: "4x" },
  ];

  return (
    <div className="flex items-center gap-4 p-4 rounded-lg" style={{ background: "rgba(30,41,59,0.05)" }} role="group" aria-label="Playback controls">
      <button
        onClick={onPrev}
        disabled={disabled || currentStep === 0}
        className="p-2 rounded-lg hover:opacity-70 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
        style={{ background: "rgba(30,41,59,0.1)" }}
        aria-label="Previous step"
      >
        <SkipBack size={20} />
      </button>

      <button
        onClick={isPlaying ? onPause : onPlay}
        disabled={disabled || totalSteps === 0}
        className="p-3 text-white rounded-full hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
        style={{ background: "var(--primary)" }}
        aria-label={isPlaying ? "Pause" : "Play"}
      >
        {isPlaying ? <Pause size={20} /> : <Play size={20} />}
      </button>

      <button
        onClick={onNext}
        disabled={disabled || currentStep >= totalSteps - 1}
        className="p-2 rounded-lg hover:opacity-70 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
        style={{ background: "rgba(30,41,59,0.1)" }}
        aria-label="Next step"
      >
        <SkipForward size={20} />
      </button>

      <button
        onClick={onReset}
        disabled={disabled || totalSteps === 0}
        className="p-2 rounded-lg hover:opacity-70 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
        style={{ background: "rgba(30,41,59,0.1)" }}
        aria-label="Reset to beginning"
      >
        <RotateCcw size={20} />
      </button>

      <div className="flex items-center gap-2 ml-4">
        <span className="text-sm" style={{ color: "rgba(30,41,59,0.6)" }}>
          {totalSteps > 0 ? `${currentStep + 1} / ${totalSteps}` : "0 / 0"}
        </span>
      </div>

      <div className="flex items-center gap-2 ml-auto">
        <label className="text-sm" style={{ color: "rgba(30,41,59,0.6)" }} htmlFor="speed-select">Speed:</label>
        <select
          id="speed-select"
          value={speed}
          onChange={(e) => onSpeedChange(parseFloat(e.target.value))}
          disabled={disabled}
          className="px-3 py-1.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          style={{ 
            background: "var(--background)",
            borderColor: "rgba(30,41,59,0.2)",
            color: "var(--foreground)"
          }}
          aria-label="Playback speed"
        >
          {speedOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}