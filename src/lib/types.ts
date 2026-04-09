export type AlgorithmType = 
  | "sorting" 
  | "graph" 
  | "pathfinding" 
  | "search" 
  | "text-only";

export interface VisualizationStep {
  description: string;
  state: SortingState | GraphState | PathfindingState | null;
}

export interface SortingState {
  array: number[];
  comparing: number[];
  swapping: number[];
  sorted: number[];
  current?: number;
}

export interface GraphState {
  nodes: GraphNode[];
  edges: GraphEdge[];
  highlighted: string[];
  path?: string[];
}

export interface GraphNode {
  id: string;
  label: string;
  x?: number;
  y?: number;
}

export interface GraphEdge {
  from: string;
  to: string;
  weight?: number;
}

export interface PathfindingState {
  grid: GridCell[][];
  start: { row: number; col: number };
  end: { row: number; col: number };
}

export type GridCell = "empty" | "wall" | "start" | "end" | "visited" | "path";

export interface Solution {
  algorithmType: AlgorithmType;
  solution: {
    steps: VisualizationStep[];
    explanation: string;
    code: string;
  };
}

export interface AppState {
  problem: string;
  isLoading: boolean;
  error: string | null;
  solution: Solution | null;
  currentStep: number;
  isPlaying: boolean;
  speed: number;
}

// Zod schemas for LLM response validation
import { z } from "zod";

const GraphNodeSchema = z.object({
  id: z.string(),
  label: z.string(),
  x: z.number().optional(),
  y: z.number().optional(),
});

const GraphEdgeSchema = z.object({
  from: z.string(),
  to: z.string(),
  weight: z.number().optional(),
});

const SortingStateSchema = z.object({
  array: z.array(z.number()),
  comparing: z.array(z.number()),
  swapping: z.array(z.number()),
  sorted: z.array(z.number()),
  current: z.number().optional(),
});

const GraphStateSchema = z.object({
  nodes: z.array(GraphNodeSchema),
  edges: z.array(GraphEdgeSchema),
  highlighted: z.array(z.string()),
  path: z.array(z.string()).optional(),
});

const PathfindingStateSchema = z.object({
  grid: z.array(z.array(z.enum(["empty", "wall", "start", "end", "visited", "path"]))),
  start: z.object({ row: z.number(), col: z.number() }),
  end: z.object({ row: z.number(), col: z.number() }),
});

export const VisualizationStepSchema: z.ZodType<VisualizationStep> = z.lazy(() =>
  z.object({
    description: z.string(),
    state: z.union([SortingStateSchema, GraphStateSchema, PathfindingStateSchema, z.null()]),
  })
);

export const SolutionSchema = z.object({
  algorithmType: z.enum(["sorting", "graph", "pathfinding", "search", "text-only"]),
  solution: z.object({
    steps: z.array(VisualizationStepSchema),
    explanation: z.string(),
    code: z.string(),
  }),
});

export function parseLLMResponse(data: unknown): Solution {
  const result = SolutionSchema.safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid LLM response: ${result.error.message}`);
  }
  return result.data;
}