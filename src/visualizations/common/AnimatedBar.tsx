"use client";

import { motion } from "framer-motion";

interface AnimatedBarProps {
  value: number;
  index: number;
  maxValue: number;
  isComparing: boolean;
  isSwapping: boolean;
  isSorted: boolean;
  isCurrent?: boolean;
}

export function AnimatedBar({
  value,
  index,
  maxValue,
  isComparing,
  isSwapping,
  isSorted,
  isCurrent,
}: AnimatedBarProps) {
  const heightPercent = (value / maxValue) * 100;
  
  let backgroundColor = "var(--primary)";
  if (isSorted) backgroundColor = "var(--secondary)";
  else if (isSwapping) backgroundColor = "var(--swapping)";
  else if (isComparing) backgroundColor = "var(--comparing)";
  
  return (
    <motion.div
      className="flex flex-col items-center justify-end w-8 md:w-12"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="w-full rounded-t-md"
        style={{
          height: `${heightPercent}%`,
          backgroundColor,
          minHeight: "20px",
        }}
        animate={{
          backgroundColor,
        }}
        transition={{ duration: 0.15 }}
      >
        <div className="flex items-center justify-center h-full">
          <span className="text-xs font-mono text-white font-bold">
            {value}
          </span>
        </div>
      </motion.div>
      <span className="mt-1 text-xs text-gray-500">{index}</span>
    </motion.div>
  );
}