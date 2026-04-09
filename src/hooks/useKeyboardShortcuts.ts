"use client";

import { useEffect, useCallback } from "react";

interface UseKeyboardShortcutsOptions {
  onPlayPause: () => void;
  onNext: () => void;
  onPrev: () => void;
  onReset: () => void;
  enabled?: boolean;
}

export function useKeyboardShortcuts({
  onPlayPause,
  onNext,
  onPrev,
  onReset,
  enabled = true,
}: UseKeyboardShortcutsOptions) {
  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (!enabled) return;
    
    const target = event.target as HTMLElement;
    if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") {
      return;
    }

    switch (event.key) {
      case " ":
        event.preventDefault();
        onPlayPause();
        break;
      case "ArrowLeft":
        event.preventDefault();
        onPrev();
        break;
      case "ArrowRight":
        event.preventDefault();
        onNext();
        break;
      case "r":
      case "R":
        event.preventDefault();
        onReset();
        break;
    }
  }, [enabled, onPlayPause, onNext, onPrev, onReset]);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleKeyDown]);
}