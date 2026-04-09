"use client";

import { usePlayback } from "@/hooks/usePlayback";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";
import { Solution, SortingState, GraphState, PathfindingState } from "@/lib/types";
import { SortingVisualizer } from "@/visualizations/SortingVisualizer";
import { GraphVisualizer } from "@/visualizations/GraphVisualizer";
import { PathfindingVisualizer } from "@/visualizations/PathfindingVisualizer";
import { PlaybackControls } from "@/components/PlaybackControls";
import { StatusBar } from "@/components/StatusBar";
import { TextOnlyMode } from "@/components/TextOnlyMode";

interface VisualizationPanelProps {
  solution: Solution;
  isPlaying: boolean;
  onPlayStateChange: (playing: boolean) => void;
}

export function VisualizationPanel({ solution, isPlaying, onPlayStateChange }: VisualizationPanelProps) {
  const { algorithmType, solution: { steps, explanation } } = solution;
  
  const handleStepChange = (step: number) => {
    // Could trigger external state sync if needed
  };

  const playback = usePlayback({
    totalSteps: steps.length,
    onStepChange: handleStepChange,
  });

  // Sync playing state with parent
  if (playback.isPlaying !== isPlaying && !playback.isPlaying) {
    // Handle external pause
  }

  // Keyboard shortcuts
  useKeyboardShortcuts({
    onPlayPause: playback.isPlaying ? playback.pause : playback.play,
    onNext: playback.next,
    onPrev: playback.prev,
    onReset: playback.reset,
    enabled: algorithmType !== "text-only" && steps.length > 0,
  });

  const currentStepData = steps[playback.currentStep];
  const state = currentStepData?.state as SortingState | GraphState | PathfindingState | null;

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 p-4 overflow-auto">
        {algorithmType === "sorting" && state && (
          <SortingVisualizer state={state as SortingState} />
        )}
        
        {algorithmType === "graph" && state && (
          <GraphVisualizer state={state as GraphState} />
        )}
        
        {algorithmType === "pathfinding" && state && (
          <PathfindingVisualizer state={state as PathfindingState} />
        )}
        
        {algorithmType === "text-only" && (
          <TextOnlyMode 
            algorithmType={algorithmType} 
            explanation={explanation} 
          />
        )}
        
        {!state && algorithmType !== "text-only" && (
          <div className="flex items-center justify-center h-64" style={{ color: "rgba(30,41,59,0.4)" }}>
            Visualization not yet implemented for {algorithmType}
          </div>
        )}
      </div>

      {algorithmType !== "text-only" && (
        <>
          <PlaybackControls
            currentStep={playback.currentStep}
            totalSteps={steps.length}
            isPlaying={playback.isPlaying}
            speed={playback.speed}
            onPlay={playback.play}
            onPause={playback.pause}
            onNext={playback.next}
            onPrev={playback.prev}
            onReset={playback.reset}
            onSpeedChange={playback.setSpeed}
            disabled={false}
          />

          <StatusBar
            description={currentStepData?.description}
            algorithmType={algorithmType}
          />
        </>
      )}
    </div>
  );
}