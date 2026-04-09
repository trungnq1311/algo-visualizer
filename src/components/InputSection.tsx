"use client";

import { useState } from "react";
import { Send, X } from "lucide-react";

interface InputSectionProps {
  onSubmit: (problem: string) => void;
  isLoading: boolean;
}

export function InputSection({ onSubmit, isLoading }: InputSectionProps) {
  const [problem, setProblem] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (problem.trim() && !isLoading) {
      onSubmit(problem);
    }
  };

  const handleClear = () => {
    setProblem("");
  };

  return (
    <div className="p-6 border-b" style={{ borderColor: "rgba(30,41,59,0.1)" }}>
      <form onSubmit={handleSubmit}>
        <label htmlFor="problem-input" className="sr-only">Enter your algorithm problem</label>
        <textarea
          id="problem-input"
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
          placeholder="Enter an algorithm problem... e.g., 'Show me how quicksort works on [5, 3, 8, 1, 9]'"
          className="w-full min-h-[120px] p-4 text-base border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          style={{ 
            background: "var(--background)",
            borderColor: "rgba(30,41,59,0.2)",
            color: "var(--foreground)"
          }}
          disabled={isLoading}
          aria-label="Enter your algorithm problem"
        />
        <div className="flex gap-3 mt-4">
          <button
            type="submit"
            disabled={!problem.trim() || isLoading}
            className="flex items-center gap-2 px-6 py-2.5 text-white font-medium rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
            style={{ background: "var(--primary)" }}
          >
            <Send size={18} />
            {isLoading ? "Solving..." : "Solve & Visualize"}
          </button>
          <button
            type="button"
            onClick={handleClear}
            disabled={!problem || isLoading}
            className="px-6 py-2.5 border font-medium rounded-lg hover:opacity-70 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
            style={{ 
              borderColor: "rgba(30,41,59,0.2)",
              color: "var(--foreground)"
            }}
          >
            Clear
          </button>
        </div>
      </form>
    </div>
  );
}