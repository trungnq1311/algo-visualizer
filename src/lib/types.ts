export type AlgorithmType = 
  | "sorting" 
  | "graph" 
  | "pathfinding" 
  | "search"
  | "text-only";

export interface VisualizationStep {
  description: string;
  state: SortingState | GraphState | PathfindingState | SearchState | null;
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

export interface SearchState {
  array: number[];
  comparing: number[];
  found: number[];
  target: number;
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
  grid: z.array(z.array(z.string())), // Accept any string values, not just enum
  start: z.object({ row: z.number(), col: z.number() }).nullable(),
  end: z.object({ row: z.number(), col: z.number() }).nullable(),
});

// Make state optional and nullable to handle LLM variations
const StateSchema = z.union([
  SortingStateSchema,
  GraphStateSchema,
  PathfindingStateSchema,
  z.null(),
]).optional();

export const VisualizationStepSchema = z.object({
  description: z.string(),
  state: z.unknown().optional(), // Accept any state object or null
});

export const SolutionSchema = z.object({
  algorithmType: z.enum(["sorting", "graph", "pathfinding", "search", "text-only"]),
  solution: z.object({
    steps: z.array(VisualizationStepSchema),
    explanation: z.string(),
    code: z.string(),
  }),
});

export function parseLLMResponse(data: unknown): Solution {
  // Validate structure but be lenient with state content
  const result = SolutionSchema.safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid LLM response: ${result.error.message}`);
  }
  // Cast to Solution - trust that the LLM provided valid structure
  return result.data as unknown as Solution;
}