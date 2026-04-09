"use client";

import { useState, useCallback, useRef, useEffect } from "react";

interface UsePlaybackOptions {
  totalSteps: number;
  onStepChange?: (step: number) => void;
}

interface UsePlaybackReturn {
  currentStep: number;
  isPlaying: boolean;
  speed: number;
  play: () => void;
  pause: () => void;
  next: () => void;
  prev: () => void;
  reset: () => void;
  setSpeed: (speed: number) => void;
  goToStep: (step: number) => void;
}

export function usePlayback({ totalSteps, onStepChange }: UsePlaybackOptions): UsePlaybackReturn {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeedState] = useState(1); // steps per second
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const play = useCallback(() => {
    if (totalSteps === 0) return;
    if (currentStep >= totalSteps - 1) {
      // Reset to beginning if at end
      setCurrentStep(0);
      onStepChange?.(0);
    }
    setIsPlaying(true);
  }, [totalSteps, currentStep, onStepChange]);

  const pause = useCallback(() => {
    setIsPlaying(false);
    clearTimer();
  }, [clearTimer]);

  const next = useCallback(() => {
    setCurrentStep((prev) => {
      const nextStep = Math.min(prev + 1, totalSteps - 1);
      onStepChange?.(nextStep);
      return nextStep;
    });
    if (isPlaying) {
      pause();
    }
  }, [totalSteps, isPlaying, pause, onStepChange]);

  const prev = useCallback(() => {
    setCurrentStep((prev) => {
      const prevStep = Math.max(prev - 1, 0);
      onStepChange?.(prevStep);
      return prevStep;
    });
    if (isPlaying) {
      pause();
    }
  }, [isPlaying, pause, onStepChange]);

  const reset = useCallback(() => {
    setCurrentStep(0);
    setIsPlaying(false);
    clearTimer();
    onStepChange?.(0);
  }, [clearTimer, onStepChange]);

  const setSpeed = useCallback((newSpeed: number) => {
    setSpeedState(newSpeed);
    // If playing, restart with new speed
    if (isPlaying) {
      clearTimer();
      intervalRef.current = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev >= totalSteps - 1) {
            setIsPlaying(false);
            clearTimer();
            return prev;
          }
          const nextStep = prev + 1;
          onStepChange?.(nextStep);
          return nextStep;
        });
      }, 1000 / newSpeed);
    }
  }, [isPlaying, totalSteps, clearTimer, onStepChange]);

  const goToStep = useCallback((step: number) => {
    const clampedStep = Math.max(0, Math.min(step, totalSteps - 1));
    setCurrentStep(clampedStep);
    onStepChange?.(clampedStep);
    if (isPlaying) {
      pause();
    }
  }, [totalSteps, isPlaying, pause, onStepChange]);

  // Handle auto-play
  useEffect(() => {
    if (isPlaying && totalSteps > 0) {
      clearTimer();
      intervalRef.current = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev >= totalSteps - 1) {
            setIsPlaying(false);
            clearTimer();
            return prev;
          }
          const nextStep = prev + 1;
          onStepChange?.(nextStep);
          return nextStep;
        });
      }, 1000 / speed);
    }

    return () => clearTimer();
  }, [isPlaying, speed, totalSteps, clearTimer, onStepChange]);

  // Reset when totalSteps changes
  useEffect(() => {
    if (totalSteps === 0) {
      setCurrentStep(0);
      setIsPlaying(false);
      clearTimer();
    }
  }, [totalSteps, clearTimer]);

  return {
    currentStep,
    isPlaying,
    speed,
    play,
    pause,
    next,
    prev,
    reset,
    setSpeed,
    goToStep,
  };
}