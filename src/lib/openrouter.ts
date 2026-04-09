import { Solution, VisualizationStep } from "./types";
import { parseLLMResponse } from "./types";

const OPENROUTER_API_URL = process.env.OPENROUTER_API_URL || "https://openrouter.ai/api/v1/chat/completions";
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const TIMEOUT_MS = parseInt(process.env.OPENROUTER_TIMEOUT_MS || "30000");

// Model fallback chain
const MODELS = [
  "openai/gpt-oss-120b:free",            // Primary
  "nvidia/nemotron-3-super-120b-a12b:free",  // Fallback 1
  "meta-llama/llama-3.3-70b-instruct:free", // Fallback 2
];

const SYSTEM_PROMPT = `You are an algorithm visualization assistant. Given a user's algorithm problem, respond with valid JSON that can be visualized.

IMPORTANT: Only use these algorithm types:
- "sorting" — for sorting algorithms (bubble, quick, merge, etc.)
- "graph" — for graph algorithms (BFS, DFS, Dijkstra, etc.)
- "pathfinding" — for path finding (A*, maze solving, etc.)
- "search" — for search algorithms (binary search, linear search, etc.)
- "text-only" — ONLY for problems that truly cannot be visualized

Response format:
{
  "algorithmType": "sorting" | "graph" | "pathfinding" | "search" | "text-only",
  "solution": {
    "steps": [
      {
        "description": "What happens in this step",
        "state": {
          // For sorting: { array: number[], comparing: number[], swapping: number[], sorted: number[] }
          // For graph: { nodes: {id, label}[], edges: {from, to, weight?}[], highlighted: string[], path?: string[] }
          // For pathfinding: { grid: string[][], start: {row, col}, end: {row, col} }
          // For search: { array: number[], comparing: number[], found: number[], target: number }
          // For text-only: null
        }
      }
    ],
    "explanation": "Step-by-step explanation in plain English",
    "code": "The algorithm code"
  }
}

For sorting visualization, each step must include:
- array: current state of the array (required, array of numbers)
- comparing: indices being compared (required, array of indices)
- swapping: indices being swapped (required, array of indices)
- sorted: indices that are sorted (required, array of indices)

For graph visualization:
- nodes: array of {id, label}
- edges: array of {from, to, weight?}
- highlighted: array of node/edge IDs to highlight

For pathfinding visualization:
- grid: 2D array of cell types
- start: {row, col} (required)
- end: {row, col} (required)

For search visualization (linear search, binary search):
- array: array of numbers being searched
- comparing: indices currently being checked
- found: indices where target was found
- target: the number being searched for

Keep steps to 10-30 for clear visualization.
If the problem genuinely cannot be visualized, use "text-only" with null state.`;

export async function solveProblem(problem: string): Promise<Solution> {
  if (!OPENROUTER_API_KEY) {
    throw new Error("API key not configured. Please set OPENROUTER_API_KEY in your environment.");
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

  // Try each model in the fallback chain
  let lastError: Error | null = null;
  
  for (const model of MODELS) {
    try {
      console.log(`[OpenRouter] Trying model: ${model}`);
      
      const response = await fetch(OPENROUTER_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
          "HTTP-Referer": "http://localhost:3000",
          "X-Title": "Algo Visualizer",
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            { role: "user", content: problem }
          ],
          temperature: 0.7,
          max_tokens: 4000,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorText = await response.text();
        // Check if it's a rate limit or server error - try next model
        if (response.status === 429 || response.status >= 500) {
          console.log(`[OpenRouter] ${model} failed with ${response.status}, trying next...`);
          lastError = new Error(`API error: ${response.status}`);
          continue;
        }
        throw new Error(`API error: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content;

      if (!content) {
        throw new Error("No response content from API");
      }

      // Success! Parse and return with Zod validation
      console.log(`[OpenRouter] Success with model: ${model}`);
      const parsed = JSON.parse(content);
      
      // Validate with Zod
      const validated = parseLLMResponse(parsed);
      
      const steps = validated.solution.steps.slice(0, 500);

      return {
        algorithmType: validated.algorithmType,
        solution: {
          steps,
          explanation: validated.solution.explanation,
          code: validated.solution.code,
        },
      };
    } catch (error) {
      console.log(`[OpenRouter] Model ${model} failed:`, error instanceof Error ? error.message : "Unknown");
      if (error instanceof Error && error.name === "AbortError") {
        lastError = new Error("Request timed out");
        break;
      }
      lastError = error instanceof Error ? error : new Error("Unknown error");
    }
  }

  clearTimeout(timeoutId);
  
  throw lastError || new Error("All models failed. Please try again.");
}

// Fallback function for rule-based simple cases
export function solveSortingSimple(problem: string): Solution | null {
  // Simple pattern matching for common sorting requests
  const sortMatch = problem.match(/sort\s*(?:the\s*)?(?:array\s*)?(?:of\s*)?(?:numbers?\s*)?(?:[:\-=]\s*)?([\d,\s]+)/i);
  
  if (sortMatch) {
    const numbers = sortMatch[1].split(/[,\s]+/).filter(Boolean).map(Number).filter(n => !isNaN(n));
    
    if (numbers.length > 0) {
      // Generate simple bubble sort steps
      const steps: VisualizationStep[] = [];
      const array = [...numbers];
      const sorted: number[] = [];
      
      for (let i = 0; i < array.length - 1; i++) {
        for (let j = 0; j < array.length - i - 1; j++) {
          steps.push({
            description: `Comparing ${array[j]} and ${array[j + 1]}...`,
            state: {
              array: [...array],
              comparing: [j, j + 1],
              swapping: [],
              sorted: [...sorted],
            }
          });
          
          if (array[j] > array[j + 1]) {
            [array[j], array[j + 1]] = [array[j + 1], array[j]];
            steps.push({
              description: `Swapping ${array[j + 1]} and ${array[j]}...`,
              state: {
                array: [...array],
                comparing: [],
                swapping: [j, j + 1],
                sorted: [...sorted],
              }
            });
          }
        }
        sorted.push(array.length - 1 - i);
      }
      
      steps.push({
        description: "Array is sorted!",
        state: {
          array: [...array],
          comparing: [],
          swapping: [],
          sorted: array.map((_, i) => i),
        }
      });

      return {
        algorithmType: "sorting",
        solution: {
          steps,
          explanation: `Bubble sort completed in ${steps.length} steps. The array is now sorted in ascending order.`,
          code: `function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}`
        }
      };
    }
  }
  
  return null;
}