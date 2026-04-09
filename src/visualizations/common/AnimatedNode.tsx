"use client";

import { motion } from "framer-motion";

interface AnimatedNodeProps {
  id: string;
  label: string;
  x: number;
  y: number;
  isHighlighted?: boolean;
  isPath?: boolean;
  size?: number;
}

export function AnimatedNode({
  id,
  label,
  x,
  y,
  isHighlighted = false,
  isPath = false,
  size = 40,
}: AnimatedNodeProps) {
  let backgroundColor = "var(--primary)";
  if (isPath) backgroundColor = "var(--secondary)";
  else if (isHighlighted) backgroundColor = "var(--accent)";

  return (
    <motion.g
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
    >
      <motion.circle
        cx={x}
        cy={y}
        r={size / 2}
        fill={backgroundColor}
        stroke={isHighlighted || isPath ? "var(--accent)" : "transparent"}
        strokeWidth={isHighlighted || isPath ? 3 : 0}
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.15 }}
      />
      <motion.text
        x={x}
        y={y}
        textAnchor="middle"
        dominantBaseline="central"
        fill="white"
        fontSize={14}
        fontWeight={600}
        fontFamily="var(--font-jetbrains-mono)"
      >
        {label}
      </motion.text>
    </motion.g>
  );
}