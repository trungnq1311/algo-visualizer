# Implementation Plan — Algo Visualizer

## 1. Product Overview

**What:** A general-purpose algorithm visualization web app where users input any algorithm problem in natural language, an LLM solves it, and the solution is visualized with animations.

**Goal:** Portfolio-quality demo that shows off LLM integration + animations.

**Target Users:** Developers, students, anyone learning algorithms.

---

## 2. Tech Stack

| Layer | Choice | Rationale |
|-------|--------|-----------|
| Framework | Next.js 16 (App Router) | Already scaffolded, good for API routes |
| Styling | Tailwind CSS 4 | Already in project, matches DESIGN.md spacing |
| Animation | Framer Motion | Required for smooth visualization animations |
| LLM | OpenRouter API | User specified — main model + 2 fallbacks |
| State | React useState/useReducer | Simple enough, no need for Redux |
| Icons | Lucide React | Clean, matches DM Sans aesthetic |

### Dependencies to Add
```bash
npm install framer-motion lucide-react openai
```

### Project Structure
```
src/
├── app/
│   ├── api/solve/route.ts    # API endpoint
│   ├── page.tsx              # Main page
│   ├── layout.tsx            # Layout with fonts
│   └── globals.css           # CSS + variables
├── components/
│   ├── InputSection.tsx
│   ├── VisualizationPanel.tsx
│   ├── SolutionPanel.tsx
│   ├── TextOnlyMode.tsx
│   ├── PlaybackControls.tsx
│   ├── StatusBar.tsx
│   └── Playground.tsx
├── lib/
│   ├── openrouter.ts
│   └── types.ts
├── hooks/
│   └── usePlayback.ts        # Playback state management
└── visualizations/
    ├── SortingVisualizer.tsx
    ├── GraphVisualizer.tsx
    ├── PathfindingVisualizer.tsx
    └── common/
        ├── AnimatedBar.tsx
        ├── AnimatedNode.tsx
        └── AnimatedGrid.tsx
```

### Environment Variables
```bash
# Required
OPENROUTER_API_KEY=your-api-key-here

# Optional (with defaults)
OPENROUTER_API_URL=https://openrouter.ai/api/v1/chat/completions
OPENROUTER_TIMEOUT_MS=30000
```

If `OPENROUTER_API_KEY` is missing, the API route returns a clear error: "API key not configured. Please set OPENROUTER_API_KEY in your environment."

---

## 3. Architecture

### File Structure
```
src/
├── app/
│   ├── api/
│   │   └── solve/
│   │       └── route.ts      # LLM integration endpoint
│   ├── page.tsx              # Main app (split-pane layout)
│   ├── layout.tsx            # Root layout with fonts
│   └── globals.css          # Tailwind + custom CSS variables
├── components/
│   ├── InputSection.tsx      # Problem input textarea + buttons
│   ├── VisualizationPanel.tsx # Animated visualization container
│   ├── SolutionPanel.tsx     # Tabbed: Explanation / Code
│   ├── TextOnlyMode.tsx      # Non-visualizable problem fallback
│   ├── PlaybackControls.tsx  # prev/pause/next/reset/speed
│   ├── StatusBar.tsx         # Current step description
│   └── Playground.tsx        # Custom data input + presets
├── lib/
│   ├── openrouter.ts         # LLM client with fallback chain
│   └── types.ts              # TypeScript interfaces
└── visualizations/
    ├── SortingVisualizer.tsx  # Bar chart for sorting algos
    ├── GraphVisualizer.tsx    # Node/edge for graph algos
    ├── PathfindingVisualizer.tsx # Grid for pathfinding
    └── common/
        ├── AnimatedBar.tsx
        ├── AnimatedNode.tsx
        └── AnimatedGrid.tsx
```

### Data Flow
1. User inputs problem → InputSection
2. Submit to `/api/solve` → LLM returns solution + visualization steps
3. Store steps in state → VisualizationPanel renders current step
4. PlaybackControls animate through steps
5. SolutionPanel shows explanation/code from LLM response

---

## 4. UI/UX Implementation (per DESIGN.md)

### Layout (Split-Pane)
- **Left Panel (60%):** Visualization area
- **Right Panel (40%):** Solution panel with tabs
- **Max width:** 1100px centered
- **Border radius:** sm:4px, md:8px, lg:12px

### Color System (CSS Variables)
```css
:root {
  --primary: #6366F1;    /* indigo */
  --secondary: #10B981;  /* emerald */
  --accent: #F59E0B;     /* amber */
  --comparing: #F59E0B;
  --swapping: #EF4444;
  --sorted: #10B981;
  --current: #6366F1;
  --bg-light: #F8FAFC;
  --bg-dark: #0F172A;
  --text-light: #1E293B;
  --text-dark: #F8FAFC;
}
```

### Typography (DM Sans + JetBrains Mono)
- Use `next/font` for DM Sans and JetBrains Mono
- Scale: 12px, 13px, 14px, 16px, 20px, 24px, 32px
- Code uses JetBrains Mono with `font-variant-numeric: tabular-nums`

### Components

**InputSection**
- Large textarea (min-height: 120px)
- "Solve & Visualize" primary button (indigo)
- "Clear" secondary button

**VisualizationPanel**
- Framer Motion animations for:
  - Bar height changes (sorting)
  - Node positions (graph)
  - Grid cell highlights (pathfinding)
- Playback: prev ◀ | ▶/⏸ | next ▶ | ↺ reset | speed dropdown
- Status bar: "Comparing 5 and 3..." / "Swapping elements..."

**SolutionPanel (Tabs)**
- Tab buttons: "Explanation" | "Code"
- Explanation: markdown-like, numbered steps
- Code: syntax-highlighted (use simple HTML + CSS for now, or prismjs)

**TextOnlyMode**
- Badge: "System Architecture" / "Algorithm Type"
- Formatted text with clear hierarchy
- No animation

**Playground**
- Input field for custom data (e.g., "5,3,8,1,9")
- Preset buttons: Random | Nearly Sorted | Reversed | Duplicates
- "Apply" button

---

## 5. LLM Integration (OpenRouter)

### API Route: `/api/solve`

**Request:**
```typescript
{ problem: string }
```

**Response Schema:**
```typescript
{
  algorithmType: "sorting" | "graph" | "pathfinding" | "search" | "text-only";
  solution: {
    steps: Array<{
      description: string;
      state: any; // visualization state at this step
    }>;
    explanation: string;
    code: string;
  };
}
```

### Fallback Chain
1. **Primary:** OpenRouter default (anthropic or openai)
2. **Fallback 1:** Different model (for variety)
3. **Fallback 2:** Cached response (if identical problem seen before)
4. **Fallback 3:** Rule-based heuristic (for common simple problems like "sort [array]")

If all fail → return error with user-friendly message.

### Prompt Engineering
System prompt should include:
- Return JSON matching schema above
- For visualizations: include step-by-step state changes
- For non-visualizable: return "text-only" type with explanation

### LLM Output Validation
Before passing LLM response to visualization components:
1. Validate against schema (zod/ajv)
2. Sanitize state data (ensure numbers are numbers, arrays are arrays)
3. Fallback to text-only if validation fails
4. Log validation failures for debugging

---

## 6. Visualization Types

### Sorting (Bar Chart)
- Array of bars with heights = values
- Colors: comparing (amber), swapping (red), sorted (emerald), current (indigo)
- Animation: height tween with spring

### Graph (Nodes + Edges)
- Nodes as circles with labels
- Edges as lines with optional weights
- Animation: highlight current node, highlight path

### Pathfinding (Grid)
- Grid cells: empty, wall, start, end, visited, path
- Animation: cell color transitions

---

## 7. Edge Cases

| Edge Case | Handling |
|-----------|----------|
| Empty input | Disable submit, show validation message |
| LLM timeout | Show error, offer retry |
| Non-visualizable problem | Detect from LLM response type, show TextOnlyMode |
| Very large input | Truncate or warn user (max 5000 chars) |
| Invalid custom data | Validate on playground input |
| Animation interruption | Reset cleanly when new problem submitted |
| Too many steps | Cap at 500 steps, warn user if truncated |

---

## 8. Testing Approach

### Logging (Development)

```typescript
// In /api/solve/route.ts
console.log('[Solve] Request received:', { problemLength: problem.length });
console.log('[Solve] Calling LLM...');
try {
  const result = await callLLM(problem);
  console.log('[Solve] LLM succeeded, steps:', result.steps?.length);
  return result;
} catch (error) {
  console.error('[Solve] LLM failed:', error.message);
  throw error;
}
```

### Logging (Production)
- No console.log in production build
- Errors logged to console.error for server-side logging
- User-facing errors include request ID for debugging

---

### Test Types

**Unit Tests (Vitest/Jest)**
- Visualization components render correctly with given props
- PlaybackControls state transitions (play/pause/step/reset)
- URL encoding/decoding for shareable links
- Input validation functions

**Integration Tests**
- `/api/solve` endpoint with mocked OpenRouter responses
- Full user flow: input → API → visualization → playback

**Manual Testing**
- Full user flow in browser
- Keyboard shortcuts work
- Error states display correctly

### Test Coverage Goals
| Component | Coverage Target |
|-----------|-----------------|
| InputSection | 80% (validation, submission) |
| PlaybackControls | 90% (all state transitions) |
| API route | 100% (all error paths) |
| VisualizationPanel | 80% (render, step changes) |

### Test Files to Create
```
tests/
├── api/
│   └── solve.test.ts       # API route integration tests
├── components/
│   ├── InputSection.test.tsx
│   ├── PlaybackControls.test.tsx
│   └── SolutionPanel.test.tsx
├── hooks/
│   └── usePlayback.test.ts # Playback state hook tests
├── lib/
│   └── openrouter.test.ts   # LLM client tests
└── utils/
    └── url.test.ts          # Shareable link encoding tests
```

---

## 9. Phased Build

### Phase 1: Foundation
- Add dependencies
- Set up fonts (DM Sans, JetBrains Mono)
- Create layout with split-pane CSS
- InputSection component

### Phase 1.5: LLM Contract Validation (NEW)
- Create minimal `/api/solve` endpoint with hardcoded test responses
- Test that visualization components can render mock data
- Validate the JSON schema contract works end-to-end
- Only proceed to Phase 2 when LLM output format is proven

### Phase 2: LLM Integration
- OpenRouter client with fallback chain
- Real `/api/solve` endpoint
- Handle response, store in state

### Phase 3: Visualizations
- SortingVisualizer with Framer Motion
- PlaybackControls
- StatusBar

### Phase 4: Solution Panel
- Tabbed interface
- Explanation + Code display

### Phase 5: Playground + Polish
- Custom data input
- Preset buttons
- Error states, loading states
- Dark mode support

### Phase 6: Scope Expansions
- Keyboard shortcuts
- Shareable links
- Responsive tablet
- Error recovery
- Loading skeleton
- Accessibility

---

## 10. Not in Scope

- User authentication
- Saving/progress persistence
- Multiple algorithm comparison
- Export animations as video
- Advanced syntax highlighting (prismjs, etc. — use simple CSS for now)

## 11. Scope Expansions Added

The following features were added via CEO review:

### D) Keyboard Shortcuts
- Space: play/pause
- Arrow left/right: step backward/forward
- R: reset

### E) Shareable Links
- Encode problem + input in URL query params
- On page load, parse URL and pre-fill input
- "Share" button copies link to clipboard

### H) Responsive Tablet Support
- Landscape tablet layout
- Breakpoint: 768px (tablets), 1024px (desktop)
- Split-pane adjusts to 50/50 on tablet
- Touch-friendly tap targets (44px min)

### I) Error Recovery
- LLM timeout: "Request timed out. Try again?" with retry button
- LLM error: Display error message with "Retry" CTA
- Invalid response: Fallback to text-only mode with warning

### J) Loading Skeleton
- Shimmer animation while LLM processes
- Skeleton states for both visualization panel and solution panel

---

## 12. Accessibility (Basic)

**Keyboard Navigation**
- Tab order: Input → Solve button → Playback controls → Solution tabs
- All interactive elements focusable with visible focus ring
- Keyboard shortcuts: Space (play/pause), Arrow keys (step), R (reset)

**Screen Reader Support**
- Form inputs have labels
- Buttons have descriptive text or aria-label
- Status updates announced via aria-live region
- Visualization state described in alt text / aria-label

**Touch Targets**
- Minimum 44px tap targets for buttons
- Adequate spacing between interactive elements

**Color Contrast**
- All text meets WCAG AA (4.5:1 for body, 3:1 for large text)
- State colors (comparing/swapping/sorted) distinguishable without color alone

---

## 13. Interaction State Coverage

| FEATURE | LOADING | EMPTY | ERROR | SUCCESS | PARTIAL |
|---------|---------|-------|-------|---------|---------|
| InputSection | Skeleton (shimmer) | "Enter an algorithm problem..." placeholder | N/A | N/A | N/A |
| VisualizationPanel | Skeleton bars | "Submit a problem to see visualization" | Error + retry button | Animated bars | Step N of M |
| SolutionPanel | Skeleton text | "Solution will appear here" | Error + retry | Explanation + code tabs | — |
| PlaybackControls | Disabled (grayed out) | Disabled | Disabled | Enabled | Enabled |