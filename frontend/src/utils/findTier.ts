"use client";
import { Quiz } from "@/interfaces/Quiz";

export const findTier = (quiz: Quiz, score: number) => {
	const {
		lowMediumCutoff,
		mediumHighCutoff,
		lowScoreText,
		mediumScoreText,
		highScoreText,
	} = quiz;
	if (score < lowMediumCutoff) {
		return lowScoreText;
	} else if (score < mediumHighCutoff) {
		return mediumScoreText;
	} else {
		return highScoreText;
	}
};
