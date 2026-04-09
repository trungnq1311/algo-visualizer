"use client";

import { FileText } from "lucide-react";

interface TextOnlyModeProps {
  algorithmType: string;
  explanation: string;
}

export function TextOnlyMode({ algorithmType, explanation }: TextOnlyModeProps) {
  const formatExplanation = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, index) => {
      const trimmed = line.trim();
      if (trimmed.startsWith("## ")) {
        return (
          <h3 key={index} className="text-lg font-semibold mt-4 mb-2" style={{ color: "var(--foreground)" }}>
            {trimmed.replace("## ", "")}
          </h3>
        );
      }
      if (trimmed.startsWith("1. ") || trimmed.match(/^\d+\.\s/)) {
        return (
          <li key={index} className="ml-4 mb-1" style={{ color: "rgba(30,41,59,0.8)" }}>
            {trimmed.replace(/^\d+\.\s/, "")}
          </li>
        );
      }
      if (trimmed === "") {
        return <br key={index} />;
      }
      return (
        <p key={index} className="mb-2" style={{ color: "rgba(30,41,59,0.8)" }}>
          {trimmed}
        </p>
      );
    });
  };

  return (
    <div className="flex flex-col h-full p-6">
      <div className="flex items-center gap-2 mb-6">
        <span className="px-3 py-1 text-xs font-medium rounded-full" style={{ background: "rgba(99,102,241,0.1)", color: "var(--primary)" }}>
          {algorithmType.replace("-", " ")}
        </span>
        <span className="text-xs" style={{ color: "rgba(30,41,59,0.5)" }}>
          Non-visualizable
        </span>
      </div>

      <div className="flex items-start gap-3 mb-6">
        <div className="p-2 rounded-lg" style={{ background: "rgba(99,102,241,0.1)" }}>
          <FileText size={20} style={{ color: "var(--primary)" }} />
        </div>
        <div className="text-sm" style={{ color: "rgba(30,41,59,0.7)" }}>
          This algorithm type cannot be visualized with animations, but here&apos;s a step-by-step explanation:
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <div className="space-y-1">
          {formatExplanation(explanation)}
        </div>
      </div>
    </div>
  );
}