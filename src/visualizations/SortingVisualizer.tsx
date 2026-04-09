"use client";

import { SortingState } from "@/lib/types";
import { AnimatedBar } from "./common/AnimatedBar";

interface SortingVisualizerProps {
  state: SortingState;
}

export function SortingVisualizer({ state }: SortingVisualizerProps) {
  const { array, comparing = [], swapping = [], sorted = [] } = state;
  
  if (!array || array.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-400">
        No data to visualize
      </div>
    );
  }

  const maxValue = Math.max(...array);

  return (
    <div className="flex items-end justify-center gap-1 md:gap-2 h-64 px-4">
      {array.map((value, index) => (
        <AnimatedBar
          key={index}
          value={value}
          index={index}
          maxValue={maxValue}
          isComparing={comparing.includes(index)}
          isSwapping={swapping.includes(index)}
          isSorted={sorted.includes(index)}
          isCurrent={false}
        />
      ))}
    </div>
  );
}