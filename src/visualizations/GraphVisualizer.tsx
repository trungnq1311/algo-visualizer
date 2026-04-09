"use client";

import { GraphState } from "@/lib/types";
import { AnimatedNode } from "./common/AnimatedNode";
import { AnimatedEdge } from "./common/AnimatedEdge";

interface GraphVisualizerProps {
  state: GraphState;
}

export function GraphVisualizer({ state }: GraphVisualizerProps) {
  const { nodes = [], edges = [], highlighted = [], path = [] } = state;

  if (!nodes || nodes.length === 0) {
    return (
      <div className="flex items-center justify-center h-64" style={{ color: "rgba(30,41,59,0.4)" }}>
        No graph data to visualize
      </div>
    );
  }

  // Calculate node positions in a circle if not provided
  const nodePositions = nodes.map((node, index) => {
    if (node.x !== undefined && node.y !== undefined) {
      return { x: node.x, y: node.y };
    }
    const centerX = 200;
    const centerY = 150;
    const radius = 100;
    const angle = (2 * Math.PI * index) / nodes.length - Math.PI / 2;
    return {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
    };
  });

  const nodeMap = new Map(nodes.map((node, i) => [node.id, nodePositions[i]]));

  return (
    <div className="flex items-center justify-center h-64">
      <svg width="400" height="300" viewBox="0 0 400 300">
        {/* Render edges first (below nodes) */}
        {edges.map((edge, index) => {
          const fromPos = nodeMap.get(edge.from);
          const toPos = nodeMap.get(edge.to);
          if (!fromPos || !toPos) return null;
          
          const isHighlighted = highlighted.includes(edge.from) && highlighted.includes(edge.to);
          const isPathNode = path.includes(edge.from) && path.includes(edge.to);
          
          return (
            <AnimatedEdge
              key={`edge-${index}`}
              fromX={fromPos.x}
              fromY={fromPos.y}
              toX={toPos.x}
              toY={toPos.y}
              weight={edge.weight}
              isHighlighted={isHighlighted || isPathNode}
            />
          );
        })}
        
        {/* Render nodes */}
        {nodes.map((node, index) => {
          const pos = nodePositions[index];
          if (!pos) return null;
          
          const isHighlighted = highlighted.includes(node.id);
          const isPath = path?.includes(node.id);
          
          return (
            <AnimatedNode
              key={node.id}
              id={node.id}
              label={node.label}
              x={pos.x}
              y={pos.y}
              isHighlighted={isHighlighted}
              isPath={isPath}
            />
          );
        })}
      </svg>
    </div>
  );
}