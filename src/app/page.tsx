"use client";

import { useState, useEffect } from "react";
import { InputSection } from "@/components/InputSection";
import { VisualizationPanel } from "@/components/VisualizationPanel";
import { SolutionPanel } from "@/components/SolutionPanel";
import { ThemeToggle } from "@/components/ThemeToggle";
import { usePlayback } from "@/hooks/usePlayback";
import { Solution } from "@/lib/types";

export default function Home() {
  const [problem, setProblem] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [solution, setSolution] = useState<Solution | null>(null);

  const playback = usePlayback({
    totalSteps: solution?.solution.steps.length || 0,
  });

  // Check for shareable link params on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const encodedProblem = params.get("q");
    if (encodedProblem) {
      try {
        const decoded = decodeURIComponent(encodedProblem);
        setProblem(decoded);
      } catch {
        // Invalid encoding, ignore
      }
    }
  }, []);

  const handleSubmit = async (problemText: string) => {
    setIsLoading(true);
    setError(null);
    setSolution(null);
    playback.reset();

    try {
      const response = await fetch("/api/solve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ problem: problemText }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setSolution(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const handleShare = () => {
    if (problem) {
      const url = new URL(window.location.href);
      url.searchParams.set("q", encodeURIComponent(problem));
      navigator.clipboard.writeText(url.toString());
    }
  };

  // Render loading skeleton
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--background)" }}>
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
          <p className="text-gray-600">Analyzing problem and generating visualization...</p>
        </div>
      </div>
    );
  }

  // Render error state
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--background)" }}>
        <div className="text-center max-w-md p-6">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ background: "rgba(239,68,68,0.1)" }}>
            <span className="text-2xl">⚠️</span>
          </div>
          <h2 className="text-xl font-semibold mb-2" style={{ color: "var(--foreground)" }}>Something went wrong</h2>
          <p className="mb-4" style={{ color: "rgba(30,41,59,0.7)" }}>{error}</p>
          <button
            onClick={() => setError(null)}
            className="px-6 py-2 text-white rounded-lg hover:opacity-90"
            style={{ background: "var(--primary)" }}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Render main UI
  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="flex justify-end p-4 pr-6">
        <ThemeToggle />
      </div>
      <div className="-mt-4">
        <InputSection onSubmit={handleSubmit} isLoading={isLoading} />
      </div>

      {solution && (
        <div className="max-w-[1100px] mx-auto p-6">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left Panel - Visualization */}
            <div className="flex-1 rounded-lg overflow-hidden" style={{ background: "var(--background)", border: "1px solid rgba(30,41,59,0.1)", minHeight: "400px" }}>
              <VisualizationPanel
                solution={solution}
                isPlaying={playback.isPlaying}
                onPlayStateChange={() => {}}
              />
            </div>

            {/* Right Panel - Solution */}
            <div className="w-full lg:w-[400px] rounded-lg overflow-hidden" style={{ background: "var(--background)", border: "1px solid rgba(30,41,59,0.1)", minHeight: "400px" }}>
              <SolutionPanel
                explanation={solution.solution.explanation}
                code={solution.solution.code}
              />
            </div>
          </div>

          {/* Share button */}
          <div className="mt-4 flex justify-end">
            <button
              onClick={handleShare}
              className="text-sm transition-colors"
              style={{ color: "rgba(30,41,59,0.5)" }}
            >
              Share link 🔗
            </button>
          </div>
        </div>
      )}

      {/* Empty state */}
      {!solution && !isLoading && !error && (
        <div className="max-w-[1100px] mx-auto p-6">
          <div className="text-center py-16">
            <h2 className="text-xl font-semibold mb-2" style={{ color: "var(--foreground)" }}>Ready to Visualize</h2>
            <p className="mb-4" style={{ color: "rgba(30,41,59,0.6)" }}>
              Enter an algorithm problem above to see it visualized with animations
            </p>
            <div className="text-sm space-y-1" style={{ color: "rgba(30,41,59,0.4)" }}>
              <p>Try: "Show me how quicksort works on [5, 3, 8, 1, 9]"</p>
              <p>Or: "Visualize bubble sort for [10, 4, 2, 6, 8]"</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}