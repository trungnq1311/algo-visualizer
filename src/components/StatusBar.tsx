"use client";

interface StatusBarProps {
  description?: string;
  algorithmType?: string;
}

export function StatusBar({ description, algorithmType }: StatusBarProps) {
  return (
    <div 
      className="px-4 py-2 border-t" 
      style={{ background: "rgba(30,41,59,0.05)", borderColor: "rgba(30,41,59,0.1)" }}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <div className="flex items-center gap-3">
        {algorithmType && algorithmType !== "text-only" && (
          <span className="px-2 py-0.5 text-xs font-medium rounded" style={{ background: "rgba(99,102,241,0.1)", color: "var(--primary)" }}>
            {algorithmType}
          </span>
        )}
        <span className="text-sm" style={{ color: "rgba(30,41,59,0.7)" }}>
          {description || "Ready"}
        </span>
      </div>
    </div>
  );
}