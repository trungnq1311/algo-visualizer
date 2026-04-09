# Design System — Algo Visualizer

## Product Context
- **What this is:** A general-purpose algorithm visualization web app where users input any algorithm problem in natural language, an LLM solves it, and the solution is visualized with animations
- **Who it's for:** Developers, students, anyone learning algorithms
- **Space/industry:** Developer tools, education tech
- **Project type:** Web app / interactive tool

## Aesthetic Direction
- **Direction:** Modern Minimal with a playful twist
- **Decoration level:** Minimal — the visualization IS the decoration
- **Mood:** Approachable, magical, "AI-powered" — signals this isn't your average dev tool
- **Reference sites:** Visualgo, CS Visualizations, Algonaut

## Typography
- **Display / Logo:** DM Sans Bold
- **Body:** DM Sans
- **UI / Labels:** DM Sans
- **Data / Tables:** JetBrains Mono (must support tabular-nums)
- **Code:** JetBrains Mono
- **Scale:** 12px, 13px, 14px, 16px, 20px, 24px, 32px

## Color
- **Approach:** Balanced — color as meaningful signal
- **Primary:** `#6366F1` (indigo) — tech/AI feel, warm than pure blue
- **Secondary:** `#10B981` (emerald) — success states, sorted elements
- **Accent:** `#F59E0B` (amber) — comparing/highlighting, "AI magic" signal
- **Neutrals:** Cool grays, `#F8FAFC` to `#1E293B`
- **Semantic States:**
  - Comparing: `#F59E0B` (amber)
  - Swapping: `#EF4444` (red)
  - Sorted: `#10B981` (emerald)
  - Current: `#6366F1` (indigo)
- **Dark mode:** Rich dark — `#0F172A` background, reduce saturation 10-20%

## Spacing
- **Base unit:** 4px
- **Density:** Comfortable
- **Scale:** 2xs(4) xs(8) sm(12) md(16) lg(24) xl(32) 2xl(48)

## Layout
- **Approach:** Split-pane hybrid
- **Left Panel:** Visualization (animated bars, nodes, grid, etc.)
- **Right Panel:** Solution Panel (tabbed: Explanation / Code)
- **Text Mode:** When LLM detects non-visualizable problem (architecture, system design), show text card instead of animation
- **Max content width:** 1100px centered
- **Border radius:** sm:4px, md:8px, lg:12px

## Motion
- **Approach:** Intentional — smooth spring animations on elements moving
- **Duration:** 150ms (micro), 250ms (short), 400ms (medium)
- **Easing:** cubic-bezier(0.4, 0, 0.2, 1)

## Components

### Input Section
- Large textarea for natural language problem input
- "Solve & Visualize" primary button
- "Clear" secondary button

### Visualization Panel
- Animated elements (bars for sorting, nodes for graphs, grid for pathfinding)
- Playback controls: previous, play/pause, next, reset, speed selector
- Status bar showing current step description

### Solution Panel (Tabbed)
- **Explanation tab:** Plain English step-by-step of what the algorithm did
- **Code tab:** Syntax-highlighted algorithm code

### Text-Only Mode
- Badge showing problem type (e.g., "System Architecture")
- Formatted explanation with numbered steps
- For problems that can't be visualized

### Interactive Playground
- Custom data input field with "Apply" button
- Preset buttons: Random, Nearly Sorted, Reversed, Duplicates

## Decisions Log
| Date | Decision | Rationale |
|------|----------|-----------|
| 2025-04-08 | Initial design system created | Created by /design-consultation based on office-hours output |
