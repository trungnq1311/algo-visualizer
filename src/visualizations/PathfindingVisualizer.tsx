"use client";

import { motion } from "framer-motion";
import { PathfindingState, GridCell } from "@/lib/types";

interface PathfindingVisualizerProps {
  state: PathfindingState;
}

const CELL_SIZE = 30;
const GAP = 2;

const cellColors: Record<GridCell, string> = {
  empty: "rgba(30,41,59,0.1)",
  wall: "rgba(30,41,59,0.8)",
  start: "var(--secondary)",
  end: "var(--primary)",
  visited: "rgba(99,102,241,0.3)",
  path: "var(--secondary)",
};

export function PathfindingVisualizer({ state }: PathfindingVisualizerProps) {
  const { grid, start, end } = state;

  if (!grid || grid.length === 0) {
    return (
      <div className="flex items-center justify-center h-64" style={{ color: "rgba(30,41,59,0.4)" }}>
        No grid data to visualize
      </div>
    );
  }

  const rows = grid.length;
  const cols = grid[0]?.length || 0;
  const width = cols * (CELL_SIZE + GAP);
  const height = rows * (CELL_SIZE + GAP);

  return (
    <div className="flex items-center justify-center h-64 overflow-auto">
      <svg width={width} height={height}>
        {grid.map((row, rowIndex) =>
          row.map((cell, colIndex) => {
            const x = colIndex * (CELL_SIZE + GAP);
            const y = rowIndex * (CELL_SIZE + GAP);
            const isStart = start?.row === rowIndex && start?.col === colIndex;
            const isEnd = end?.row === rowIndex && end?.col === colIndex;
            const color = isStart ? cellColors.start : isEnd ? cellColors.end : cellColors[cell];

            return (
              <motion.rect
                key={`${rowIndex}-${colIndex}`}
                x={x}
                y={y}
                width={CELL_SIZE}
                height={CELL_SIZE}
                rx={4}
                fill={color}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.15 }}
              />
            );
          })
        )}
      </svg>
      
      <div className="ml-4 text-xs space-y-1" style={{ color: "rgba(30,41,59,0.6)" }}>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded" style={{ background: cellColors.start }} />
          <span>Start</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded" style={{ background: cellColors.end }} />
          <span>End</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded" style={{ background: cellColors.wall }} />
          <span>Wall</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded" style={{ background: cellColors.visited }} />
          <span>Visited</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded" style={{ background: cellColors.path }} />
          <span>Path</span>
        </div>
      </div>
    </div>
  );
}