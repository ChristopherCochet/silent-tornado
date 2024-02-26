"use client";
import { Quiz } from "@/interfaces/Quiz";

export const findTier = (quiz: Quiz, score: number): string | undefined => {
  const {
    lowMediumCutoff,
    mediumHighCutoff,
    lowScoreText,
    mediumScoreText,
    highScoreText,
  } = quiz;

  if (score < lowMediumCutoff) return lowScoreText;

  if (score < mediumHighCutoff) return mediumScoreText;

  return highScoreText;
};
