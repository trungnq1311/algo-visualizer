# Algo Visualizer

An interactive algorithm visualization tool that uses AI to solve algorithm problems and presents the solution as animated steps.

## Features

- **Natural Language Input** — Describe any algorithm problem in plain English
- **AI-Powered Solutions** — Uses OpenRouter (LLM) to analyze and solve the problem
- **Visual Animations** — Watch sorting, graph, and pathfinding algorithms step-by-step
- **Playback Controls** — Play, pause, step forward/back, adjust speed
- **Multiple Algorithm Types** — Sorting, Graph, Pathfinding, Search
- **Text-Only Mode** — For problems that can't be visualized
- **Dark Mode** — Toggle between light and dark themes
- **Keyboard Shortcuts** — Space to play/pause, arrows to step

## Quick Start

1. **Clone and install dependencies**
   ```bash
   npm install
   ```

2. **Configure API key**
   ```bash
   cp .env.example .env.local
   # Edit .env.local and add your OpenRouter API key
   # Get a free key at https://openrouter.ai/keys
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## Usage

1. Enter an algorithm problem in the input field (e.g., "sort the array [5, 3, 8, 1, 2]")
2. Click "Visualize" or press Enter
3. Watch the algorithm solve the problem step-by-step
4. Use playback controls to navigate through steps

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- OpenRouter API

## License

MIT