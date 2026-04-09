"use client";

import { motion } from "framer-motion";

interface SearchState {
  array: number[];
  comparing: number[];
  found: number[];
  target: number;
}

interface SearchVisualizerProps {
  state: SearchState;
}

const BAR_WIDTH = 40;
const BAR_GAP = 8;
const MAX_HEIGHT = 150;

export function SearchVisualizer({ state }: SearchVisualizerProps) {
  const { array, comparing = [], found = [], target } = state;

  if (!array || array.length === 0) {
    return (
      <div className="flex items-center justify-center h-64" style={{ color: "rgba(30,41,59,0.4)" }}>
        No array data to visualize
      </div>
    );
  }

  const maxVal = Math.max(...array);
  const width = array.length * (BAR_WIDTH + BAR_GAP);

  return (
    <div className="flex flex-col items-center p-4">
      <div className="mb-4 text-lg font-medium" style={{ color: "var(--foreground)" }}>
        Searching for: <span className="font-bold text-red-500">{target}</span>
      </div>
      <svg width={width} height={MAX_HEIGHT + 30}>
        {array.map((value, index) => {
          const height = (value / maxVal) * MAX_HEIGHT;
          const isComparing = comparing.includes(index);
          const isFound = found.includes(index);
          
          let fill = "var(--muted)";
          if (isFound) fill = "var(--secondary)";
          else if (isComparing) fill = "var(--primary)";

          return (
            <g key={index}>
              <motion.rect
                x={index * (BAR_WIDTH + BAR_GAP)}
                y={MAX_HEIGHT - height}
                width={BAR_WIDTH}
                height={height}
                rx={4}
                fill={fill}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2 }}
              />
              <text
                x={index * (BAR_WIDTH + BAR_GAP) + BAR_WIDTH / 2}
                y={MAX_HEIGHT + 18}
                textAnchor="middle"
                fontSize={12}
                fill="var(--foreground)"
              >
                {value}
              </text>
              <text
                x={index * (BAR_WIDTH + BAR_GAP) + BAR_WIDTH / 2}
                y={MAX_HEIGHT + 30}
                textAnchor="middle"
                fontSize={10}
                fill="rgba(30,41,59,0.5)"
              >
                {index}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}