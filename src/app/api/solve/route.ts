import { NextRequest, NextResponse } from "next/server";
import { solveProblem, solveSortingSimple } from "@/lib/openrouter";
import { checkRateLimit, getClientIP } from "@/lib/ratelimit";

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip = getClientIP(request);
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a moment." },
        { status: 429 }
      );
    }

    const { problem } = await request.json();

    if (!problem || typeof problem !== "string") {
      return NextResponse.json(
        { error: "Problem is required" },
        { status: 400 }
      );
    }

    // Trim and validate length
    const trimmedProblem = problem.trim();
    if (trimmedProblem.length === 0) {
      return NextResponse.json(
        { error: "Problem cannot be empty" },
        { status: 400 }
      );
    }

    if (trimmedProblem.length > 5000) {
      return NextResponse.json(
        { error: "Problem is too long (max 5000 characters)" },
        { status: 400 }
      );
    }

    console.log("[Solve] Request received:", { problemLength: trimmedProblem.length });

    // Try rule-based simple solution first
    const simpleSolution = solveSortingSimple(trimmedProblem);
    if (simpleSolution) {
      console.log("[Solve] Using rule-based solution");
      return NextResponse.json(simpleSolution);
    }

    // Fall back to LLM
    console.log("[Solve] Calling LLM...");
    const solution = await solveProblem(trimmedProblem);
    console.log("[Solve] LLM succeeded, steps:", solution.solution.steps?.length);

    return NextResponse.json(solution);
  } catch (error) {
    console.error("[Solve] Error:", error instanceof Error ? error.message : "Unknown error");
    
    if (error instanceof Error) {
      if (error.message.includes("API key")) {
        return NextResponse.json(
          { error: error.message },
          { status: 500 }
        );
      }
      if (error.message.includes("timed out")) {
        return NextResponse.json(
          { error: "Request timed out. Please try again." },
          { status: 504 }
        );
      }
    }

    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}