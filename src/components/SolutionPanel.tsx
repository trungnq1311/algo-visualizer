"use client";

import { useState } from "react";
import { FileText, Code } from "lucide-react";

interface SolutionPanelProps {
  explanation: string;
  code: string;
}

type Tab = "explanation" | "code";

export function SolutionPanel({ explanation, code }: SolutionPanelProps) {
  const [activeTab, setActiveTab] = useState<Tab>("explanation");

  return (
    <div className="flex flex-col h-full">
      <div className="flex border-b" style={{ borderColor: "rgba(30,41,59,0.1)" }} role="tablist">
        <button
          onClick={() => setActiveTab("explanation")}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-opacity ${
            activeTab === "explanation"
              ? "border-b-2"
              : "hover:opacity-70"
          }`}
          style={{ 
            color: activeTab === "explanation" ? "var(--primary)" : "rgba(30,41,59,0.5)",
            borderColor: activeTab === "explanation" ? "var(--primary)" : "transparent"
          }}
          role="tab"
          aria-selected={activeTab === "explanation"}
          aria-controls="explanation-panel"
        >
          <FileText size={16} />
          Explanation
        </button>
        <button
          onClick={() => setActiveTab("code")}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-opacity ${
            activeTab === "code"
              ? "border-b-2"
              : "hover:opacity-70"
          }`}
          style={{ 
            color: activeTab === "code" ? "var(--primary)" : "rgba(30,41,59,0.5)",
            borderColor: activeTab === "code" ? "var(--primary)" : "transparent"
          }}
          role="tab"
          aria-selected={activeTab === "code"}
          aria-controls="code-panel"
        >
          <Code size={16} />
          Code
        </button>
      </div>

      <div className="flex-1 overflow-auto p-4">
        {activeTab === "explanation" && (
          <div 
            className="prose prose-sm max-w-none" 
            role="tabpanel" 
            id="explanation-panel"
            aria-label="Algorithm explanation"
          >
            <p className="whitespace-pre-wrap" style={{ color: "rgba(30,41,59,0.8)" }}>{explanation}</p>
          </div>
        )}

        {activeTab === "code" && (
          <pre 
            className="text-sm p-4 rounded-lg overflow-x-auto font-mono" 
            style={{ background: "#1E293B", color: "#F8FAFC" }}
            role="tabpanel"
            id="code-panel"
            aria-label="Algorithm code"
          >
            <code>{code}</code>
          </pre>
        )}
      </div>
    </div>
  );
}