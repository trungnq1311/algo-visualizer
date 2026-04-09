"use client";

import { motion } from "framer-motion";

interface AnimatedEdgeProps {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  weight?: number;
  isHighlighted?: boolean;
}

export function AnimatedEdge({
  fromX,
  fromY,
  toX,
  toY,
  weight,
  isHighlighted = false,
}: AnimatedEdgeProps) {
  return (
    <g>
      <motion.line
        x1={fromX}
        y1={fromY}
        x2={toX}
        y2={toY}
        stroke={isHighlighted ? "var(--accent)" : "rgba(30,41,59,0.3)"}
        strokeWidth={isHighlighted ? 3 : 2}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.3 }}
      />
      {weight !== undefined && (
        <motion.rect
          x={(fromX + toX) / 2 - 12}
          y={(fromY + toY) / 2 - 10}
          width={24}
          height={20}
          fill="var(--background)"
          rx={4}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, delay: 0.3 }}
        />
      )}
      {weight !== undefined && (
        <motion.text
          x={(fromX + toX) / 2}
          y={(fromY + toY) / 2}
          textAnchor="middle"
          dominantBaseline="central"
          fill="var(--foreground)"
          fontSize={12}
          fontFamily="var(--font-jetbrains-mono)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, delay: 0.3 }}
        >
          {weight}
        </motion.text>
      )}
    </g>
  );
}